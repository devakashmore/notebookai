import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Note title is required"],
        trim: true,
        maxlength: 200,
    },
    body: {
        type: String,
        required: [true, "Note content is required"],
        trim: true,
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
},
    {
        timestamps: true
    }

)

export const Note = mongoose.model("Note", noteSchema);
