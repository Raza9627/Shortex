import crypto from "crypto";
import Url from "../models/urlModel.js";

//for unique visitors
function getVisitorHash(req, shortCode) {
    const forwardedFor = req.headers["x-forwarded-for"];
    const ip = Array.isArray(forwardedFor)
        ? forwardedFor[0]
        : forwardedFor
            ? forwardedFor.split(",")[0].trim()
            : req.socket?.remoteAddress || "unknown";

    const userAgent = req.headers["user-agent"] || "unknown";
    const salt = process.env.VISITOR_HASH_SALT || "shortex-dev-salt";

    return crypto
        .createHash("sha256")
        .update(`${ip}|${userAgent}|${shortCode}|${salt}`)
        .digest("hex");
}
export async function redirectUrl(req, res) {
    try {
        const { shortCode } = req.params;

        const url = await Url.findOne({ shortCode });

        if (!url) {
            return res.status(404).json({
                message: "Short URL not found"
            });
        }

        if (!url.isActive) {
            return res.status(404).json({
                message: "URL is disabled"
            });
        }

        if (url.expiresAt && new Date() > url.expiresAt) {
            return res.status(404).json({
                message: "URL has expired"
            });
        }
    const visitorHash = getVisitorHash(req, url.shortCode);
        const clickEntry = { clickedAt: new Date() };

        // Atomic update: only increments uniqueClicks if this visitorHash isn't already recorded
        const updatedUrl = await Url.findOneAndUpdate(
            { _id: url._id, uniqueVisitors: { $ne: visitorHash } },
            {
                $inc: { clicks: 1, uniqueClicks: 1 },
                $addToSet: { uniqueVisitors: visitorHash },
                $push: { clickHistory: clickEntry }
            },
            { new: true }
        );

        // If the visitor was already in uniqueVisitors, only increment total clicks & history
        if (!updatedUrl) {
            await Url.findByIdAndUpdate(url._id, {
                $inc: { clicks: 1 },
                $push: { clickHistory: clickEntry }
            });
        }
      

        res.redirect(url.originalUrl);

    } catch (error) {
        console.log("error is", error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
}