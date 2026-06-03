export default function HeroTile() {
  return (
    <section className="glass relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-violet-600/20 via-zinc-900 to-cyan-500/20">

      <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 to-cyan-500/10 blur-3xl" />

      <div className="relative z-10">
        <h1 className="text-4xl font-bold">
          Welcome Back 👋
        </h1>

        <p className="text-zinc-400 mt-2">
          Keep learning and maintain your streak.
        </p>

        <div className="mt-6 inline-flex items-center rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2">
          🔥 12 Day Streak
        </div>
      </div>

    </section>
  );
}