
import api from "../lib/axios.js";


export const summarizeNote = async (id, length = "medium") => {
    const response = await api.post(
        `api/v1/ai/notes/${id}/summarize`,
        { length }
    );

    return response.data;
};