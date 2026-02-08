"use client";

import Link from "next/link";

const memes = [
  { image: "https://ext.same-assets.com/2724122922/638085464.png", title: "When Pou finally gets fed" },
  { image: "https://ext.same-assets.com/2724122922/834338212.jpeg", title: "Pou watching the chart" },
  { image: "https://ext.same-assets.com/2724122922/3098409359.jpeg", title: "Pou after mooning" },
  { image: "https://ext.same-assets.com/2724122922/1834857983.png", title: "POV: You forgot to feed Pou" },
  { image: "https://ext.same-assets.com/2724122922/2657494458.png", title: "Pou holders be like" },
  { image: "https://ext.same-assets.com/2724122922/3052727536.png", title: "When someone says sell" },
  { image: "https://ext.same-assets.com/2724122922/815639962.png", title: "Pou on a Monday" },
  { image: "https://ext.same-assets.com/2724122922/3464707162.jpeg", title: "To the moon!" },
  { image: "https://ext.same-assets.com/2724122922/2458184094.png", title: "Pou stare" },
];

export default function Memes() {
  const handleDownload = (imageUrl: string, title: string) => {
    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = `${title.replace(/\s+/g, "-").toLowerCase()}.png`;
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="py-16 px-4 max-w-5xl mx-auto">
      <h2 className="text-4xl md:text-5xl text-center mb-4 uppercase">POU MEMES</h2>
      <p className="text-center text-sm mb-10 italic">The dankest Pou memes in the metaverse!</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {memes.map((meme, index) => (
          <div key={index} className="hand-drawn-card overflow-hidden">
            <div className="aspect-square overflow-hidden">
              <img
                src={meme.image}
                alt={meme.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3">
              <h3 className="text-sm mb-2">{meme.title}</h3>
              <button
                onClick={() => handleDownload(meme.image, meme.title)}
                className="download-btn text-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                DOWNLOAD
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 hand-drawn-card p-6 text-center max-w-xl mx-auto">
        <h3 className="text-2xl mb-2 uppercase italic">GOT A FIRE POU MEME?</h3>
        <p className="text-sm mb-4 italic">Share your creations with the community!</p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link
            href="https://x.com/PouonX"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#c45d3e] hover:bg-[#b04830] text-white px-6 py-2 rounded-lg text-sm transition-colors uppercase"
          >
            SHARE ON TWITTER
          </Link>
          <Link
            href="#"
            className="border-2 border-[#33251a] hover:bg-[#33251a] hover:text-white px-6 py-2 rounded-lg text-sm transition-colors uppercase"
          >
            JOIN TELEGRAM
          </Link>
        </div>
      </div>
    </section>
  );
}
