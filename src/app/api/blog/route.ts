import { streamText } from "ai";
import { google } from "@ai-sdk/google";
import { buildBlogPrompt } from "@/lib/prompts";

export const maxDuration = 60;

export async function POST(req: Request) {
  const { prompt, tone, length } = await req.json();

  const result = streamText({
    model: google("gemini-2.5-flash"),
    system: buildBlogPrompt(tone, length),
    prompt,
  });

  return result.toUIMessageStreamResponse();
}
