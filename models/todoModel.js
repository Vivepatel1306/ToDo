import mongoose from "mongoose";

const todoModel = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    createdBy: {
        ref: "users",
        type: mongoose.Schema.ObjectId
    }

}, { timestamps: true })

export default mongoose.model("todo", todoModel);