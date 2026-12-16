import mongoose from "mongoose";
import { Note } from "../models/note.model.js";


export const createNote = async (req, res) => {

    try {
        const { title, body } = req.body;

        if (!title?.trim() || !body?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Title and body are required",
            });
        }

        const note = await Note.create({
            title,
            body,
            userId: req.user._id,
        });

        return res.status(200).json({
            success: true,
            message: "note created successfully",
            note
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to create note",
            error: error.message,
        });
    }

};

//get  all notes
export const getAllNotes = async (req, res) => {
    try {
        const notes = await Note.find({
            userId: req.user._id
        }).sort({ updatedAt: -1 });

        if (!notes) {
            res.status(400).json({
                error: "notes not found",
                success: false
            })
        }

        return res.status(200).json({
            success: true,
            count: notes.length,
            notes,
        })


    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Failed to fetch notes",
            error: error.message,
        });

    }
}

// get single note
export const getSingleNote = async (req, res) => {

    try {
        const { id } = req.params;

        // Validate MongoDB ID
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid note ID",
            });
        }

        const note = await Note.findOne({
            _id: id,
            userId: req.user._id
        })

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found",
            });
        }

        return res.status(200).json({
            success: true,
            note,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch note",
            error: error.message,
        });

    }

};

// update note
// update using id 
export const updateNote = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, body } = req.body;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid note ID",
            });
        }

        const updates = {};

        if (title !== undefined) {
            if (typeof title !== "string" || !title.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Title cannot be empty",
                });
            }
            updates.title = title;
        }


        if (body !== undefined) {
            if (typeof body !== "string" || !body.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Body cannot be empty",
                });
            }

            updates.body = body;
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Provide title or body to update",
            });
        }

        const note =await Note.findOneAndUpdate(
            {
                _id: id,
                userId: req.user._id
            },
            {
                $set: updates,
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Note updated successfully",
            note,
        });


    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to update note",
            error: error.message,
        });

    }
}

// delete note
export const deleteNote = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid note ID",
            });
        }

        const note = await Note.findOneAndDelete({
            _id: id,
            userId: req.user._id,
        });
        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found",
            });
        }
        return res.status(200).json({
            success: true,
            message: "Note deleted successfully",
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to delete note",
            error: error.message,
        });
    }
}