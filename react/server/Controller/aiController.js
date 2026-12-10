import { GoogleGenAI } from '@google/genai';
import { sanitizeText } from '../middlewares/sanitize.js';

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

// Test API
export const testAI = (req, res) => {

    res.status(200).json({
        success: true,
        message: "AI API is working successfully"
    });

};

// Generate AI Summary
export const summarizeTask = async (req, res) => {

    try {

        const { text } = req.body;

        // Validate input
        if (!text || typeof text !== 'string' || !text.trim()) {

            return res.status(400).json({
                success: false,
                message: "Please provide valid text to summarize"
            });

        }

        // Call Gemini AI
        const response = await ai.models.generateContent({

            model: 'gemini-2.5-flash',

            contents: `Summarize the following text in simple and clear points:\n\n${text}`

        });

        // Sanitize AI output
        const summary = sanitizeText(response.text || '');

        return res.status(200).json({

            success: true,
            message: "Summary generated successfully",
            summary: summary

        });

    } catch (error) {

        console.error("AI Error:", error.message);

        return res.status(500).json({

            success: false,
            message: "Failed to generate AI summary"

        });

    }

};