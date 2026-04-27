// //
import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";
export async function POST(req) {
  const elevenlabs = new ElevenLabsClient({
    apiKey: process.env.ELEVENLABS_API_KEY, // It's best to use an environment variable here
  });
  try {
    const { text } = await req.json();
    const audio = await elevenlabs.textToSpeech.convert(
      "pNInz6obpgDQGcFmaJgB",
      {
        modelId: "eleven_multilingual_v2",
        text: text,
        outputFormat: "mp3_44100_128",
      },
    );

    // You can then stream this audio or save it to a file
    return new Response(audio, {
      headers: {
        "Content-Type": "audio/mpeg",
      },
    });
  } catch (err) {
    console.error("Error generating audio:", err);
    throw new Error("Failed to generate audio");
  }
}
