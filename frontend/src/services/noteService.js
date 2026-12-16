import api from "../lib/axios.js"

// get all notes
export const getAllNotes = async () => {
    const response = await api.get("api/v1/notes");
    return response.data;
};

// Get a single note
export const getNoteById = async (id) => {
    const response = await api.get(`api/v1/notes/${id}`);
    return response.data;
};
// Create a note
export const createNote = async (noteData) => {
    const response = await api.post("api/v1/notes", noteData);
    return response.data;
};

// Update a note
export const updateNote = async (id, noteData) => {
    const response = await api.put(`api/v1/notes/${id}`, noteData);
    return response.data;
};

// Delete a note
export const deleteNote = async (id) => {
    const response = await api.delete(`api/v1/notes/${id}`);
    return response.data;
};