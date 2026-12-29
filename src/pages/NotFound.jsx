import { Link } from "react-router-dom";

export const NotFound = () => {
  return (
    <main className="band--red flex min-h-screen flex-col items-start justify-center px-[var(--gutter)] py-16 text-ink">
      <p className="caption-box">Signal lost</p>
      <h1 className="mt-4 font-display text-[clamp(7rem,32vw,26rem)] leading-[0.86]">404</h1>
      <p className="mt-6 max-w-[40ch] text-xl leading-relaxed">
        Nothing lives at{" "}
        <span className="break-all font-mono text-[0.9em] font-bold">
          {typeof window !== "undefined" ? window.location.pathname : "/unknown"}
        </span>
        . That page moved or never existed.
      </p>
      <Link to="/" className="btn-system btn-system-ink mt-8">
        Back to the portfolio
      </Link>
    </main>
  );
};
