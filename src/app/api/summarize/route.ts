import { streamText } from "ai";
import { google } from "@ai-sdk/google";
import { buildSummarizePrompt } from "@/lib/prompts";

export const maxDuration = 60;

export async function POST(req: Request) {
  const { prompt, format } = await req.json();

  const result = streamText({
    model: google("gemini-2.5-flash"),
    system: buildSummarizePrompt(format),
    prompt,
  });

  return result.toUIMessageStreamResponse();
}
