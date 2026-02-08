import Link from "next/link";

const socialLinks = [
  { icon: "https://ext.same-assets.com/2724122922/541564712.png", name: "X (Twitter)", href: "https://x.com/PouonX" },
  { icon: "https://ext.same-assets.com/2724122922/2622517924.png", name: "Telegram", href: "#" },
  { icon: "https://ext.same-assets.com/2724122922/2533742283.png", name: "TikTok", href: "https://www.tiktok.com/tag/pou" },
  { icon: "https://ext.same-assets.com/2724122922/2739868617.png", name: "DexScreener", href: "https://dexscreener.com/solana/6CmWKrLcYsnPAjhPZ9jtkebF3rDfVG25kGP2F6mKXgbd" },
  { icon: "https://ext.same-assets.com/2724122922/1906151714.png", name: "Pump.fun", href: "https://pump.fun/coin/BPpmFzoRgWmT3xyemQS1rx7mEdwsMNQ4923GCLSEpump" },
];

export default function JoinMovement() {
  return (
    <section className="py-16 px-4 max-w-4xl mx-auto">
      <h2 className="text-4xl md:text-5xl text-center mb-4 uppercase italic">JOIN THE POU MOVEMENT</h2>
      <p className="text-center text-sm mb-10 italic">Connect with the Pou army across all platforms!</p>

      <div className="hand-drawn-card overflow-hidden mb-8">
        <img
          src="https://ext.same-assets.com/2724122922/1586156997.png"
          alt="Pou Movement Banner"
          className="w-full h-auto"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-8">
        {socialLinks.map((link, index) => (
          <Link
            key={index}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="social-card flex flex-col items-center gap-2"
          >
            <img
              src={link.icon}
              alt={link.name}
              className="w-10 h-10 object-contain"
            />
            <span className="text-sm">{link.name}</span>
          </Link>
        ))}
      </div>

      <div className="hand-drawn-card p-8 text-center">
        <h3 className="text-2xl mb-4 uppercase">BE PART OF THE REVOLUTION!</h3>
        <p className="text-sm mb-6">
          Join thousands of Pou holders worldwide. Follow us on social media for updates, memes, and exclusive content!
        </p>
        <Link
          href="https://jup.ag/swap?sell=So11111111111111111111111111111111111111112&buy=BPpmFzoRgWmT3xyemQS1rx7mEdwsMNQ4923GCLSEpump"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-[#c45d3e] hover:bg-[#b04830] text-white px-8 py-3 rounded-lg text-lg transition-colors uppercase tracking-wide"
        >
          BUY POU NOW
        </Link>
      </div>
    </section>
  );
}
