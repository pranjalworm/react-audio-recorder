import { audioBlobToBase64 } from "../common/utils";

const OLLAMA_CHAT_ENDPOINT = "/ollama/api/chat";
const MODEL = "gemma-amae:latest";

export async function transcribeAudioToText(
  recordingBlob: Blob,
): Promise<string> {
  const base64Data = await audioBlobToBase64(recordingBlob);

  const response = await fetch(OLLAMA_CHAT_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        {
          role: "user",
          content:
            "Transcribe this audio. Return only the transcription text, nothing else.",
          images: [base64Data],
        },
      ],
      stream: false,
    }),
  });

  if (!response.ok) {
    throw new Error(`Ollama request failed: ${response.status}`);
  }

  const data = (await response.json()) as { message: { content: string } };
  return data.message.content;
}
