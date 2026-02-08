const tokenStats = [
  {
    image: "https://ext.same-assets.com/2724122922/4216741320.jpeg",
    title: "TOTAL SUPPLY",
    value: "1,000,000,000 POU",
  },
  {
    image: "https://ext.same-assets.com/2724122922/2601915552.jpeg",
    title: "NO TAXES",
    value: "0% buy/sell tax",
  },
  {
    image: "https://ext.same-assets.com/2724122922/271234659.jpeg",
    title: "LP BURNED",
    value: "100% liquidity burned",
  },
  {
    image: "https://ext.same-assets.com/2724122922/4073226441.jpeg",
    title: "COMMUNITY",
    value: "No team tokens",
  },
];

export default function Tokenomics() {
  return (
    <section className="py-16 px-4 max-w-4xl mx-auto">
      <h2 className="text-4xl md:text-5xl text-center mb-4 uppercase">TOKENOMICS</h2>

      <div className="flex justify-center mb-6">
        <img
          src="https://ext.same-assets.com/2724122922/1401574868.png"
          alt="Pou Tokenomics"
          className="w-72 h-auto object-contain"
        />
      </div>

      <p className="text-center text-sm mb-8 uppercase">
        POU MADE <span className="text-[#c45d3e]">1 BILLION TOKENS</span> FOR THE COMMUNITY. NO GREEDY DEVS, JUST PURE{" "}
        <span className="text-[#c45d3e]">COMMUNITY POWER!</span>
      </p>

      <div className="token-address-box mb-8 max-w-xl mx-auto">
        <span className="font-bold uppercase text-sm">TOKEN ADDRESS</span>
        <span className="text-xs break-all"></span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {tokenStats.map((stat, index) => (
          <div key={index} className="hand-drawn-card p-3 text-center">
            <div className="w-full h-24 mb-2 overflow-hidden rounded">
              <img
                src={stat.image}
                alt={stat.title}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-sm font-bold uppercase">{stat.title}</h3>
            <p className="text-xs">{stat.value}</p>
          </div>
        ))}
      </div>

      <p className="text-center text-xs italic">
        No presale. No insider allocations. Just pure community vibes!
      </p>
    </section>
  );
}
