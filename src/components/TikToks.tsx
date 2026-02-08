"use client";

import { useEffect } from "react";

// TikTok video IDs for Pou content
const tiktokIds = [
  "7339847251234567430",
  "7340123456789012345",
  "7341234567890123456",
  "7342345678901234567",
  "7343456789012345678",
  "7344567890123456789",
  "7345678901234567890",
  "7346789012345678901",
];

function TikTokEmbed({ videoId }: { videoId: string }) {
  return (
    <div className="hand-drawn-card overflow-hidden">
      <div className="relative aspect-[9/16] bg-black">
        <iframe
          src={`https://www.tiktok.com/embed/v2/${videoId}`}
          className="w-full h-full"
          allowFullScreen
          allow="encrypted-media"
          style={{ border: "none" }}
        />
      </div>
    </div>
  );
}

// Fallback component with images linking to TikTok
const tiktokImages = [
  { poster: "https://ext.same-assets.com/2724122922/638085464.png", username: "@gloomypal" },
  { poster: "https://ext.same-assets.com/2724122922/834338212.jpeg", username: "@gloomypal" },
  { poster: "https://ext.same-assets.com/2724122922/3098409359.jpeg", username: "@gloomypal" },
  { poster: "https://ext.same-assets.com/2724122922/1834857983.png", username: "@gloomypal" },
  { poster: "https://ext.same-assets.com/2724122922/2657494458.png", username: "@gloomypal" },
  { poster: "https://ext.same-assets.com/2724122922/3052727536.png", username: "@joaodoce" },
  { poster: "https://ext.same-assets.com/2724122922/815639962.png", username: "@lifeofpou" },
  { poster: "https://ext.same-assets.com/2724122922/3464707162.jpeg", username: "@pouplushiess" },
];

function TikTokCard({ poster, username }: { poster: string; username: string }) {
  return (
    <a
      href="https://www.tiktok.com/tag/pou"
      target="_blank"
      rel="noopener noreferrer"
      className="hand-drawn-card overflow-hidden block group"
    >
      <div className="relative aspect-[9/16] bg-black">
        <img
          src={poster}
          alt={`TikTok by ${username}`}
          className="w-full h-full object-cover"
        />

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="text-center text-white">
            <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center mx-auto mb-2 shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="#333">
                <polygon points="6 3 20 12 6 21 6 3" />
              </svg>
            </div>
            <p className="text-sm font-bold">Watch on TikTok</p>
          </div>
        </div>

        {/* Play icon always visible */}
        <div className="absolute bottom-3 right-3">
          <div className="w-10 h-10 bg-black/60 rounded-full flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="white">
              <polygon points="6 3 20 12 6 21 6 3" />
            </svg>
          </div>
        </div>
      </div>
      <div className="p-2 bg-[#f5e6d3]">
        <p className="text-xs">{username}</p>
      </div>
    </a>
  );
}

export default function TikToks() {
  // Load TikTok embed script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://www.tiktok.com/embed.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <section className="py-16 px-4 max-w-5xl mx-auto">
      <h2 className="text-4xl md:text-5xl text-center mb-4 uppercase italic">POU TIKTOKS</h2>
      <p className="text-center text-sm mb-10 italic">Watch Pou&apos;s adventures on TikTok!</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {tiktokImages.map((tiktok, index) => (
          <TikTokCard key={index} poster={tiktok.poster} username={tiktok.username} />
        ))}
      </div>

      <div className="text-center mt-8">
        <a
          href="https://www.tiktok.com/tag/pou"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-[#c45d3e] hover:bg-[#b04830] text-white px-8 py-3 rounded-lg text-lg transition-colors uppercase tracking-wide"
        >
          VIEW MORE ON TIKTOK
        </a>
      </div>
    </section>
  );
}
