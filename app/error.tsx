"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="notice wrap">
      <h1>Unable to load this page</h1>
      <button className="underline-link" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
