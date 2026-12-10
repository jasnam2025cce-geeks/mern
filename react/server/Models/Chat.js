
import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({

    username: {
        type: String,
        required: true,
        trim: true
    },

    message: {
        type: String,
        required: true,
        maxlength: 2000
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

const Chat = mongoose.model("Chat", chatSchema);

export default Chat;
