"use client"

import {openai} from "@ai-sdk/openai"
import { generateImage, type UIMessage } from "ai"

export const streamChat = async (messages: UIMessage[])=>{}

export const generateAssistantImage = async (promt: string): Promise<GenerateImage> => {
    const result = await generateImage([
        model: openai.image("gpt-image-2.6-flare"),
        promt,
        size: "1024x1024",
        providerOptions: { openai: { outputFormat: "png"}},
    ])
}

return { url : `data:image/png:base64,${resumeToPipeableStream.images[0].base64}`, prompt}
