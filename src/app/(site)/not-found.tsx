import Link from "next/link";

export default function NotFound() {
  return (
    <section className="band">
      <h1>We could not find that page</h1>
      <p className="gap"><Link href="/">Go to the home page</Link></p>
    </section>
  );
}
