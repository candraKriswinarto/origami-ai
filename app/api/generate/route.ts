import { OpenRouter } from "@openrouter/sdk";
import { NextRequest, NextResponse } from "next/server";

const openrouter = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY!,
});

const ORIGAMI_STYLE =
  "A hyper-detailed origami version of the described subject, folded from high-quality colored paper with crisp edges and realistic paper texture. The folds capture the subject's iconic features in a simplified geometric form. Placed on a clean studio surface with soft shadows. Minimalist collectible art style, photorealistic detail, sharp focus.";

  export async function POST(req: NextRequest) {
    try {
      const { prompt } = await req.json();

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json({ error: "No prompt provided" }, { status: 400 });
    }

    const fullPrompt = `${prompt}. ${ORIGAMI_STYLE}`;

    const result = await openrouter.chat.send({
      chatGenerationParams: {
        model: 'google/gemini-2.5-flash-image',
        messages: [
          {
            role: 'user',
            content: fullPrompt
          }
        ],
        modalities: ["image"]
      }
    })

    const message = result.choices[0].message as any;

    if (!message.images || message.images.length === 0) {
      return NextResponse.json(
        { error: "No image returned from model" },
        { status: 500 }
      );
    }

    const imageUrl = message.images[0].imageUrl.url;

    return NextResponse.json({
      imageUrl,
      prompt: fullPrompt,
    });
    } catch(err) {
    console.error("Generate error:", err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
    }
  }
