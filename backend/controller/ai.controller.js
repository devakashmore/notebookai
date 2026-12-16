import mongoose from "mongoose";
import { Note } from "../models/note.model.js";
import { generateSummary } from "../services/gemini.service.js";

export const summarizeNote = async (req, res) => {
    try {
        const { id } = req.params;
        const { length = "medium" } = req.body;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid note ID",
            });
        }

        const allowedLengths = ["short", "medium", "detailed"];

        if (!allowedLengths.includes(length)) {
            return res.status(400).json({
                success: false,
                message: "Invalid summary length",
            });
        }

        // Find note belonging to logged-in user
        const note = await Note.findOne({
            _id: id,
            userId: req.user._id,
        });

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found",
            });
        }

        // Generate AI summary
        const summary = await generateSummary(
            note.body,
            length
        );

        return res.status(200).json({
            success: true,
            message: "Summary generated successfully",
            summary,
            noteId: note._id,
            length,
        });

    } catch (error) {
        console.error("AI Summary Error:", error);

        if (error.status === 503 || error.status === 429) {
            return res.status(error.status).json({
                success: false,
                message: "AI service is temporarily busy. Please try again."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to generate summary"
        });
    }
}