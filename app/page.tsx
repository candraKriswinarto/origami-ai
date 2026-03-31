"use client";

import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate() {
    if (!prompt.trim()) {
      setError("Please describe what you want to create.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.imageUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-16 px-4">
      <div className="w-full max-w-xl space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Origami AI Generator</h1>
          <p className="text-gray-500 mt-1 text-sm">
            Describe what you want, and AI will create origami-style art
          </p>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Describe Your Origami
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="A cute panda sitting on bamboo..."
            className="w-full h-32 px-4 py-3 rounded-xl border border-gray-200 
              text-gray-900 placeholder:text-gray-400 text-sm
              focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent
              resize-none"
          />
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading || !prompt.trim()}
          className="w-full py-3 rounded-xl bg-gray-900 text-white font-medium text-sm
            hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "Generating... this may take 30s" : "Generate Origami"}
        </button>

        {error && (
          <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {result && (
          <div className="space-y-3">
            <p className="text-sm font-medium text-gray-700">Origami Result</p>
            <div className="relative w-full aspect-square rounded-xl overflow-hidden border border-gray-200 bg-gray-100">
              <img
                src={result}
                alt="Origami result"
                className="w-full h-full object-cover"
              />
            </div>
            <a
              href={result}
              download="origami-art.png"
              className="block w-full py-3 rounded-xl border border-gray-300
                text-center text-sm font-medium text-gray-700
                hover:bg-gray-100 transition-colors"
            >
              Download Image ↓
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
