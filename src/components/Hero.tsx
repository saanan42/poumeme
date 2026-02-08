import Link from "next/link";

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center py-8 px-4 text-center">
      <div className="relative mb-4">
        <img
          src="https://ext.same-assets.com/2724122922/219538742.png"
          alt="Pou Character"
          className="w-48 h-48 md:w-64 md:h-64 object-contain"
        />
      </div>

      <div className="mb-4">
        <img
          src="https://ext.same-assets.com/2724122922/4048031254.png"
          alt="POU"
          className="w-80 md:w-[450px] object-contain"
        />
      </div>

      <p className="text-lg md:text-xl mb-6 tracking-wide uppercase">
        THE VIRTUAL PET IN ALL OF US
      </p>

      <Link
        href="https://jup.ag/swap?sell=So11111111111111111111111111111111111111112&buy=BPpmFzoRgWmT3xyemQS1rx7mEdwsMNQ4923GCLSEpump"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#c45d3e] hover:bg-[#b04830] text-white px-8 py-3 rounded-lg text-lg transition-colors uppercase tracking-wide"
      >
        BUY POU
      </Link>
    </section>
  );
}
