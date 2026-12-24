
"use server";

import { openai } from "@ai-sdk/openai";
import { generateImage, type UIMessage } from "ai";

export const streamChat = async (messages: UIMessage[]) => {};

export const generateAssistantImage = async (
  prompt: string
): Promise<{ url: string; prompt: string }> => {
  const result = await generateImage({
    model: openai.image("gpt-image-2.6-flare"),
    prompt,
    size: "1024x1024",
    providerOptions: {
      openai: {
        outputFormat: "png",
      },
    },
  });

  return {
    url: `data:${result.image.mediaType};base64,${result.image.base64}`,
    prompt,
  };
};
