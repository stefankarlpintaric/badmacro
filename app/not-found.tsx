import Link from "next/link";
export default function Missing() {
  return (
    <section className="notice wrap">
      <h1>Page not found</h1>
      <Link href="/" className="underline-link">
        Back to Bad Macro
      </Link>
    </section>
  );
}
