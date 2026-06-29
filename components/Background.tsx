"use client";

export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base gradient wash */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_-10%,#241a20_0%,#1a1418_45%,#150f13_100%)]" />

      {/* wine glow */}
      <div className="animate-pulse-glow absolute -left-40 top-20 h-[36rem] w-[36rem] rounded-full bg-wine/20 blur-[140px]" />
      {/* denim glow */}
      <div
        className="animate-pulse-glow absolute -right-40 top-[40%] h-[34rem] w-[34rem] rounded-full bg-denim/15 blur-[150px]"
        style={{ animationDelay: "2s" }}
      />
      {/* lower wine glow */}
      <div
        className="animate-pulse-glow absolute bottom-0 left-1/3 h-[30rem] w-[30rem] rounded-full bg-wine-deep/15 blur-[160px]"
        style={{ animationDelay: "4s" }}
      />

      {/* faint vertical guide lines for editorial structure */}
      <div className="absolute inset-0 mx-auto max-w-6xl px-6">
        <div className="grid h-full grid-cols-2 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="border-l border-white/[0.025] last:border-r" />
          ))}
        </div>
      </div>
    </div>
  );
}
