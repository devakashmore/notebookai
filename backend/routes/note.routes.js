import { Router } from "express";
import { protect } from "../middlewares/auth.middleware.js"
import {
    createNote,
    updateNote,
    getAllNotes,
    getSingleNote,
    deleteNote
} from "../controller/note.controller.js"

const router = Router();

// All routes below require authentication
router.use(protect);

// Create note
router.post("/", createNote);

// Get single note
router.get("/:id", getSingleNote);

// Get all notes
router.get("/", getAllNotes);

// Update note
router.put("/:id", updateNote);

// Delete note
router.delete("/:id", deleteNote);

export default router;