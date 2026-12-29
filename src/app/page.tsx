import { existsSync } from "node:fs";
import Image from "next/image";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

export default function Home() {
  const photo = ["jpg", "jpeg", "png", "webp"]
    .map(ext => "/images/hero." + ext)
    .find(path => existsSync(process.cwd() + "/public" + path));

  return (
    <>
      <Navbar />
      <main>
        <section>
          <p className="artist">Sabrina Carpenter</p>
          <h1>Short n’ <em>Scheduled</em></h1>
          <p>Upcoming shows and the latest news.</p>
          <button disabled>View events <span aria-hidden="true">→</span></button>
        </section>
        <div className="photo">
          {photo && <Image src={photo} alt="" fill unoptimized />}
        </div>
      </main>
      <Footer />
    </>
  );
}
