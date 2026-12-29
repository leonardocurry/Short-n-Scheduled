import { readFileSync } from "node:fs";
import styles from "./news.module.css";

// The first block contains the headline and an optional second line for the byline.
const text = readFileSync(process.cwd() + "/src/app/news/article.txt", "utf8");
const [heading, ...paragraphs] = text.trim().split(/\r?\n(?:[ \t]*\r?\n)+/);
const [headline, ...byline] = heading.split(/\r?\n/);

export const metadata = { title: (headline || "News") + " | Short n’ Scheduled" };

export default function News() {
  return (
    <main>
      <article className={styles.article}>
        <p className={styles.label}>News</p>
        <h1>{headline}</h1>
        {byline.length > 0 && <p className={styles.byline}>{byline.join(" ")}</p>}
        <div className={styles.story}>
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>
    </main>
  );
}
