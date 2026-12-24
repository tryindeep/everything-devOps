
export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#eae5dc] px-5 py-12 text-[#29231f]">
      <div className="relative w-full max-w-5xl overflow-hidden border border-[#d5cabc] bg-[#faf8f2] shadow-[0_25px_80px_rgba(50,35,20,0.12)]">

        {/* Top decoration */}
        <div className="flex items-center justify-between border-b border-[#e5dfd4] px-8 py-6 sm:px-14">
          <span className="font-serif text-lg italic tracking-wide">
            A special occasion.
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#958779]">
            A day to remember
          </span>
        </div>

        <div className="grid md:grid-cols-[1.5fr_1fr]">

          {/* Main content */}
          <section className="flex flex-col justify-center px-8 py-16 sm:px-14 sm:py-24">

            <p className="mb-8 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-[#a35b50]">
              <span className="h-px w-8 bg-[#a35b50]" />
              Celebrating you
            </p>

            <h1 className="font-serif text-6xl leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
              Happy
              <br />
              <span className="font-normal italic text-[#a35b50]">
                Birthday,
              </span>
              <br />
              Tridip.
            </h1>

            <p className="mt-10 max-w-md text-base leading-8 text-[#756b60]">
              Here's to another year of big dreams, new beginnings,
              unexpected adventures, and everything you've been
              working towards.
            </p>

            <div className="mt-12 flex items-center gap-4">
              <div className="h-px w-12 bg-[#a35b50]" />
              <p className="font-serif text-lg italic text-[#a35b50]">
                Keep becoming.
              </p>
            </div>
          </section>

          {/* Decorative side panel */}
          <aside className="relative flex min-h-[380px] flex-col items-center justify-center overflow-hidden bg-[#762f38] px-8 py-16 text-[#faf2e7]">

            {/* Decorative circles */}
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#ffffff20]" />
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-[#ffffff20]" />
            <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full border border-[#ffffff20]" />

            <div className="relative z-10 text-center">
              <span className="font-mono text-xs uppercase tracking-[0.35em] text-[#e8c5b3]">
                Chapter
              </span>

              <div className="my-7 font-serif text-8xl italic leading-none">
                ✳
              </div>

              <h2 className="font-serif text-4xl italic">
                Make a wish.
              </h2>

              <p className="mx-auto mt-5 max-w-[220px] text-sm leading-7 text-[#e9d5cc]">
                May this year bring you closer to the life you imagine.
              </p>

              <div className="mx-auto mt-10 h-px w-16 bg-[#e8c5b3]/60" />

              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-[#e8c5b3]">
                With love, always.
              </p>
            </div>
          </aside>
        </div>

        {/* Footer */}
        <footer className="flex flex-col items-center justify-between gap-3 border-t border-[#e5dfd4] px-8 py-6 sm:flex-row sm:px-14">
          <p className="font-serif text-sm italic text-[#8c8074]">
            One more trip around the sun.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#a35b50]">
            Made for Tridip ♡
          </p>
        </footer>

      </div>
    </main>
  );
}
