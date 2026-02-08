import Link from "next/link";

const socialIcons = [
  { icon: "https://ext.same-assets.com/2724122922/1229500557.png", alt: "DEX" },
  { icon: "https://ext.same-assets.com/2724122922/2739868617.png", alt: "DexScreener" },
  { icon: "https://ext.same-assets.com/2724122922/1906151714.png", alt: "Pump.fun" },
  { icon: "https://ext.same-assets.com/2724122922/2622517924.png", alt: "Telegram" },
  { icon: "https://ext.same-assets.com/2724122922/541564712.png", alt: "X (Twitter)" },
  { icon: "https://ext.same-assets.com/2724122922/2533742283.png", alt: "TikTok" },
];

export default function Header() {
  return (
    <header className="w-full py-4 px-6 flex justify-between items-center">
      <Link href="/" className="flex items-center gap-2">
        <img
          src="https://ext.same-assets.com/2724122922/219538742.png"
          alt="Pou Logo"
          className="w-10 h-10 object-contain"
        />
        <img
          src="https://ext.same-assets.com/2724122922/4048031254.png"
          alt="Pou Text"
          className="w-16 h-8 object-contain"
        />
      </Link>

      <nav className="flex items-center gap-4">
        {socialIcons.map((item, index) => (
          <img
            key={index}
            src={item.icon}
            alt={item.alt}
            className="w-8 h-8 object-contain"
          />
        ))}
      </nav>
    </header>
  );
}
