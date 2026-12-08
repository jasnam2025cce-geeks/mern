
import Chat from "../Models/Chat.js";

export const getMessages = async (req, res) => {

    try {

        const messages = await Chat.find()
            .sort({ createdAt: 1 })
            .limit(100);

        res.status(200).json({
            success: true,
            messages: messages
        });

    } catch (error) {

        console.log("Chat Fetch Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to fetch chat messages"
        });

    }

};
