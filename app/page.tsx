"use client";

import { useState, useRef } from "react";
import Canvas from "@/components/Canvas";
import PromptForm from "@/components/PromptForm";
import ImageHistory from "@/components/ImageHistory";

export default function Home() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<
    { url: string; prompt: string; timestamp: Date }[]
  >([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleGenerateImage = async (text: string) => {
    setIsGenerating(true);

    try {
      const response = await fetch("/api/generate-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: text }),
      });

      if (response.ok) {
        const data = await response.json();
        const newImage = {
          url: data.url,
          prompt: text,
          timestamp: new Date(),
        };
        setGeneratedImages((prev) => [newImage, ...prev]);

        const img = new Image();
        img.onload = () => {
          if (canvasRef.current) {
            const ctx = canvasRef.current.getContext("2d");
            if (ctx) {
              canvasRef.current.width = img.width;
              canvasRef.current.height = img.height;
              ctx.drawImage(img, 0, 0);
            }
          }
        };
        img.src = data.url;
      }
    } catch (error) {
      console.error("Failed to generate image:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleClearCanvas = () => {
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-black">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            AI Image Canvas
          </h1>
          <p className="text-zinc-400">
            Generate stunning images with AI in real-time
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
              <PromptForm
                onSubmit={handleGenerateImage}
                isLoading={isGenerating}
              />
            </div>

            <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-white">Canvas</h2>
                <button
                  onClick={handleClearCanvas}
                  className="px-3 py-1 text-sm bg-red-600 hover:bg-red-700 text-white rounded transition-colors"
                >
                  Clear
                </button>
              </div>
              <Canvas ref={canvasRef} />
            </div>
          </div>

          <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
            <h2 className="text-xl font-semibold text-white mb-4">History</h2>
            <ImageHistory
              images={generatedImages}
              onSelectImage={(image) => {
                const img = new Image();
                img.onload = () => {
                  if (canvasRef.current) {
                    const ctx = canvasRef.current.getContext("2d");
                    if (ctx) {
                      canvasRef.current.width = img.width;
                      canvasRef.current.height = img.height;
                      ctx.drawImage(img, 0, 0);
                    }
                  }
                };
                img.src = image.url;
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
