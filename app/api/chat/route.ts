// File: app/api/chat/route.ts

import { google } from '@ai-sdk/google';
import { streamText, convertToModelMessages, type UIMessage } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  // Extract the `messages` from the body of the request
  const { messages }: { messages: UIMessage[] } = await req.json();

  // Call the language model with the prompt and stream the response
  const result = await streamText({
    // Use the `google` provider to call the Gemini API
    model: google('gemini-2.5-flash'), // Or whichever Gemini model you prefer
    
    // The `useChat` hook sends the entire chat history,
    // so we convert it to the format the model expects.
    messages: convertToModelMessages(messages),
  });

  // Respond with the stream
  return result.toUIMessageStreamResponse();
}