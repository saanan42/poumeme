export default function Footer() {
  return (
    <footer className="py-12 px-4 bg-[#d4b896] text-center">
      <div className="max-w-2xl mx-auto">
        <img
          src="https://ext.same-assets.com/2724122922/3346648511.png"
          alt="Pou Logo"
          className="w-20 h-20 mx-auto mb-4 object-contain"
        />

        <h3 className="text-xl mb-4 uppercase">POU MEMECOIN</h3>

        <p className="text-xs mb-4 opacity-80">
          Disclaimer: Cryptocurrency trading involves significant risk. $POU is a meme coin with no intrinsic value or expectation of financial return.
          Please do your own research before investing. This is not financial advice.
        </p>

        <p className="text-xs opacity-60">
          &copy; 2026 Pou Memecoin. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
