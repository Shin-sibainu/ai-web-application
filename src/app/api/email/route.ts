import { streamText } from "ai";
import { google } from "@ai-sdk/google";
import { buildEmailPrompt } from "@/lib/prompts";

export const maxDuration = 60;

export async function POST(req: Request) {
  const { prompt, recipient, politeness } = await req.json();

  const result = streamText({
    model: google("gemini-2.5-flash"),
    system: buildEmailPrompt(recipient, politeness),
    prompt,
  });

  return result.toUIMessageStreamResponse();
}
