import mongoose from "mongoose";
import Note from "../models/Note.js";

export const getAllNotes = async (req, res) => {
	try {
		const notes = await Note.find().sort({ createdAt: -1 }); // -1 will sort in desc (newest first)
		res.status(200).json(notes);
	} catch (error) {
		console.error("Error while getting all notes", error);
		res.status(500).json({ message: "Intenal server error" });
	}
};

export const getOneNote = async (req, res) => {
	try {
		const { id } = req.params;

		const note = await Note.findById(id);

		if (!note) return res.status(404).json({ message: "Note not found!" });

		res.status(200).json(note);
	} catch (error) {
		console.error("Error while getting a note", error);
		res.status(500).json({ message: "Intenal server error" });
	}
};

export const createNote = async (req, res) => {
	try {
		const { title, content } = req.body;

		const note = new Note({ title, content });

		const savedNote = await note.save();

		res.status(201).json(savedNote);
	} catch (error) {
		console.error("Error while creating note", error);
		res.status(500).json({ message: "Intenal server error" });
	}
};

export const updateNote = async (req, res) => {
	try {
		const { id } = req.params;
		const { title, content } = req.body;

		const updatedNote = await Note.findByIdAndUpdate(
			id,
			{ title, content },
			{ new: true }
		);

		if (!updatedNote)
			return res.status(404).json({ message: "Note not found!" });

		res.status(200).json(updatedNote);

		// const updatedNote =
	} catch (error) {
		console.error("Error while updating note", error);
		res.status(500).json({ message: "Intenal server error" });
	}
};

export const deleteNote = async (req, res) => {
	try {
		const { id } = req.params;

		const deletingNote = await Note.findByIdAndDelete(id);

		if (!deletingNote)
			return res.status(404).json({ message: "Note not found!" });

		res.status(200).json({ message: "Note deleted successfully!" });
	} catch (error) {
		console.error("Error while deleting note", error);
		res.status(500).json({ message: "Intenal server error" });
	}
};

