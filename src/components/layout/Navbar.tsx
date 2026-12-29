import Link from "next/link";

export default function Navbar() {
  return (
    <header>
      <strong><Link href="/">Short n’ Scheduled</Link></strong>
      <nav aria-label="Main">
        <Link href="/events">Events</Link>
        <Link href="/news">News</Link>
      </nav>
    </header>
  );
}
