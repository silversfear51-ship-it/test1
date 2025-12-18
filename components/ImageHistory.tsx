"use client";

import Image from "next/image";

interface ImageHistoryProps {
  images: {
    url: string;
    prompt: string;
    timestamp: Date;
  }[];
  onSelectImage: (image: { url: string; prompt: string; timestamp: Date }) => void;
}

export default function ImageHistory({
  images,
  onSelectImage,
}: ImageHistoryProps) {
  return (
    <div className="space-y-3 max-h-96 overflow-y-auto">
      {images.length === 0 ? (
        <p className="text-zinc-500 text-sm text-center py-8">
          No generated images yet
        </p>
      ) : (
        images.map((image, index) => (
          <button
            key={index}
            onClick={() => onSelectImage(image)}
            className="w-full text-left p-3 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors group"
          >
            <div className="flex gap-3">
              <div className="w-12 h-12 bg-zinc-700 rounded flex-shrink-0 overflow-hidden relative">
                <Image
                  src={image.url}
                  alt={image.prompt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white truncate font-medium">
                  {image.prompt.substring(0, 30)}
                  {image.prompt.length > 30 ? "..." : ""}
                </p>
                <p className="text-xs text-zinc-400 mt-1">
                  {image.timestamp.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          </button>
        ))
      )}
    </div>
  );
}
