import Link from "next/link";

const steps = [
  {
    number: "1",
    title: "CREATE A WALLET WITH PHANTOM",
    description: "Visit PHANTOM.APP and follow the simple steps to create a new account with the Phantom app or browser extension.",
  },
  {
    number: "2",
    title: "GET SOME SOL",
    description: "Tap the buy button in the app to purchase Solana, or deposit SOL to your Phantom wallet from the crypto exchange of your choice.",
  },
  {
    number: "3",
    title: "SWAP SOL FOR POU",
    description: "Tap the swap icon in your Phantom wallet and paste the POU token address. Swap your SOL for POU.",
  },
  {
    number: "4",
    title: "YOU ARE NOW A POU HOLDER!",
    description: "Welcome to the POU ARMY!",
  },
];

export default function HowToBuy() {
  return (
    <section className="py-16 px-4 max-w-4xl mx-auto">
      <h2 className="text-4xl md:text-5xl text-center mb-4 uppercase">HOW TO BUY</h2>
      <p className="text-center text-sm mb-10 uppercase">
        FOLLOW THESE EASY STEPS TO BECOME A POU HOLDER.
      </p>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 grid grid-cols-2 gap-4">
          {steps.map((step, index) => (
            <div key={index} className="hand-drawn-card p-4">
              <h3 className="text-base font-bold mb-2 uppercase">
                {step.number}. {step.title}
              </h3>
              <p className="text-xs">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="hand-drawn-card overflow-hidden flex items-center justify-center">
          <img
            src="https://ext.same-assets.com/2724122922/2113261204.gif"
            alt="Pou Animation"
            className="w-full h-auto max-w-[250px] object-contain"
          />
        </div>
      </div>

      <div className="flex justify-center mt-8">
        <Link
          href="https://jup.ag/swap?sell=So11111111111111111111111111111111111111112&buy=BPpmFzoRgWmT3xyemQS1rx7mEdwsMNQ4923GCLSEpump"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#c45d3e] hover:bg-[#b04830] text-white px-8 py-3 rounded-lg text-lg transition-colors uppercase tracking-wide"
        >
          BUY POU HERE
        </Link>
      </div>
    </section>
  );
}
