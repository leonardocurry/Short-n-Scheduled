import { existsSync } from "node:fs";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const photo = ["jpg", "jpeg", "png", "webp"]
    .map(ext => "/images/hero." + ext)
    .find(path => existsSync(process.cwd() + "/public" + path));

  return (
    <main className="landing">
      <section>
        <p className="artist">Sabrina Carpenter</p>
        <h1>Short n’ <em>Scheduled</em></h1>
        <p>Upcoming shows and the latest news.</p>
        <Link href="/events">View events <span aria-hidden="true">→</span></Link>
      </section>
      <div className="photo">
        {photo && <Image src={photo} alt="" fill unoptimized />}
      </div>
    </main>
  );
}
