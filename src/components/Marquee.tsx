"use client";

export default function Marquee() {
  const text = "I AM POU, YOU ARE POU, WE ARE POU! • ";
  const repeatedText = text.repeat(20);

  return (
    <div className="w-full bg-[#c45d3e] py-3 overflow-hidden">
      <div className="animate-scroll whitespace-nowrap">
        <span className="text-white text-lg uppercase tracking-wide">
          {repeatedText}
        </span>
      </div>
    </div>
  );
}
