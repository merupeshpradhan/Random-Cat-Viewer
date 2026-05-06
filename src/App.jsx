import { useEffect, useState } from "react";

function App() {
  const [cat, setCat] = useState(null);
  const [loading, setLoading] = useState(true);

  async function fetchCat() {
    setLoading(true);
    const url = "https://api.freeapi.app/api/v1/public/cats/cat/random";
    const option = { method: "GET", headers: { accepts: "application/json" } };

    try {
      const response = await fetch(url, option);
      const data = await response.json();
      setCat(data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCat();
  }, []);

  const temperamentTraits = cat?.temperament?.split(",") ?? [];

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),transparent_30%),radial-gradient(circle_at_bottom,_rgba(139,92,246,0.18),transparent_30%),#0f172a] text-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center px-6 py-12">
        <section className="mb-10 text-center">
          <span className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200 shadow-sm shadow-slate-950/20">
            🐾 Every refresh brings a new furry friend
          </span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Random Cat Viewer
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-300 sm:text-base">
            Explore the world's most charming breeds with a single click. A
            refreshed cat appears each time, complete with origin, personality,
            and adorable details.
          </p>
        </section>

        <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.8)] backdrop-blur-xl sm:p-10">
          {loading ? (
            <div className="flex min-h-[320px] flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-slate-700/70 bg-slate-950/70 px-6 py-10 text-center text-slate-300">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-sky-400"></div>
              <p className="text-lg font-medium">Finding a cute cat...</p>
              <p className="max-w-md text-sm text-slate-400">
                Hang tight while we fetch a fresh feline from the API.
              </p>
            </div>
          ) : cat ? (
            <div className="grid gap-8 lg:grid-cols-[340px_minmax(0,1fr)]">
              <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-3 shadow-2xl shadow-slate-950/40">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] bg-slate-950/70">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 hover:scale-[1.01]"
                  />
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-[1.75rem] border border-slate-800/80 bg-slate-900/90 p-6 shadow-inner shadow-slate-950/20">
                  <h2 className="text-3xl font-semibold text-white">
                    {cat.name}
                  </h2>
                  <p className="mt-2 text-sm uppercase tracking-[0.24em] text-sky-300/80">
                    {cat.origin || "Unknown origin"}
                  </p>
                </div>

                <div className="rounded-[1.75rem] bg-slate-950/90 p-6 text-slate-300 shadow-lg shadow-slate-950/20">
                  <h3 className="mb-3 text-lg font-medium text-slate-100">
                    About this cat
                  </h3>
                  <p className="leading-7 text-slate-300">{cat.description}</p>
                </div>

                <div className="rounded-[1.75rem] bg-slate-900/90 p-5 text-slate-300 shadow-inner shadow-slate-950/20">
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
                    Temperament
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {temperamentTraits.map((trait, i) => (
                      <span
                        key={i}
                        className="rounded-full bg-slate-800/90 px-3 py-2 text-xs font-medium text-slate-200 ring-1 ring-slate-700/60"
                      >
                        {trait.trim()}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={fetchCat}
                  className="inline-flex items-center justify-center rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-400/30 transition hover:-translate-y-0.5 hover:bg-sky-300"
                >
                  Next Random Cat
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-700/70 bg-slate-950/70 p-10 text-center text-slate-300">
              <p className="text-lg font-medium">No cat found.</p>
              <p className="mt-2 text-sm text-slate-400">
                Please try again using the button below.
              </p>
              <button
                onClick={fetchCat}
                className="mt-6 inline-flex items-center justify-center rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-400/30 hover:bg-sky-300"
              >
                Reload
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default App;
