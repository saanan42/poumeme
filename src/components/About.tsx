export default function About() {
  return (
    <section className="py-16 px-4 max-w-4xl mx-auto">
      <h2 className="text-4xl md:text-5xl text-center mb-6 uppercase">ABOUT POU</h2>

      <p className="text-center text-sm md:text-base mb-10 max-w-2xl mx-auto uppercase leading-relaxed">
        POU ISN&apos;T JUST A VIRTUAL PET. POU IS A LEGEND. A CULTURAL ICON. REMEMBER STAYING UP LATE
        FEEDING YOUR POU? PLAYING GAMES TOGETHER? NOW, POU IS BACK AS A MEMECOIN THAT
        BRINGS TOGETHER MILLIONS WHO GREW UP WITH THIS ADORABLE BLOB.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="hand-drawn-card p-4">
            <h3 className="text-lg font-bold mb-2 uppercase">THE MISSION</h3>
            <p className="text-sm">
              To unite the Pou community worldwide and create the most wholesome, fun, and nostalgic memecoin in crypto.
            </p>
          </div>

          <div className="hand-drawn-card p-4">
            <h3 className="text-lg font-bold mb-2 uppercase">WHY POU?</h3>
            <ul className="text-sm space-y-1">
              <li>Millions grew up with Pou</li>
              <li>No VCs, pure community power</li>
              <li>Wholesome vibes only</li>
            </ul>
          </div>
        </div>

        <div className="hand-drawn-card overflow-hidden">
          <img
            src="https://ext.same-assets.com/2724122922/78162750.jpeg"
            alt="Pou in city"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
