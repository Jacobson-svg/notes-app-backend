import express from "express";
const router = express.Router();
import { getAllNotes, getOneNote, createNote, updateNote, deleteNote } from "../controllers/notesController.js";

router.get("/", getAllNotes);
router.get("/:id", getOneNote);
router.post("/", createNote);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

export default router