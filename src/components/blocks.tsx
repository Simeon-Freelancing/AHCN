// Page sections that appear on more than one page.
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Drawing, type Subject, type Theme } from "./Drawing";
import { formatDate, getBanner, getNews } from "@/lib/content";

type PageKey = Parameters<typeof getBanner>[0];

export async function Banner({ page, colour, subject, theme, children }: { page: PageKey; colour: "green" | "indigo" | "red" | "gold"; subject: Subject; theme: Theme; children?: ReactNode }) {
  const { title, lead } = await getBanner(page);
  return (
    <section className={`band head ${colour}`}>
      <div>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {children}
      </div>
      <Drawing subject={subject} theme={theme} />
    </section>
  );
}

export function JoinCall() {
  return (
    <section className="band gold">
      <div className="two">
        <div><h2>Bring your business under the tent</h2></div>
        <div>
          <p className="lead">Every registration is reviewed, and we write to you with the outcome.</p>
          <div className="btns">
            <Link className="btn" href="/register">Register your company</Link>
            <Link className="btn line" href="/partner-with-us">Partner with us</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const FIELDS = [["#006B4F", "#FFF8E7", "#F5B21A"], ["#F5B21A", "#006B4F", "#1F3A8A"], ["#1F3A8A", "#F5B21A", "#FFF8E7"], ["#C8321F", "#F5B21A", "#FFF8E7"], ["#006B4F", "#F5B21A", "#FFF8E7"], ["#F5B21A", "#C8321F", "#006B4F"]];

type Person = { name: string; office: string; bio: string; photo: string | null };

export function People({ people, className, start = 0 }: { people: readonly Person[]; className: string; start?: number }) {
  return (
    <ul className={className}>
      {people.map((p, i) => {
        const [background, body, head] = FIELDS[(i + start) % FIELDS.length];
        return (
          <li key={`${p.office}-${i}`}>
            <div className="face" style={{ background }}>
              {p.photo ? (
                <Image src={p.photo} alt={p.name} width={440} height={440} sizes="220px" />
              ) : (
                <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M16 104V92a34 30 0 0 1 68 0v12z" fill={body} /><circle cx="50" cy="38" r="17" fill={head} /></svg>
              )}
            </div>
            <h3>{p.name}</h3>
            <b>{p.office}</b>
            <p className="small">{p.bio}</p>
          </li>
        );
      })}
    </ul>
  );
}

export async function NewsCards({ limit }: { limit?: number }) {
  const news = (await getNews()).slice(0, limit);
  if (!news.length) return <p className="gap">News is coming soon.</p>;
  return (
    <div className="cards gap">
      {news.map((n, i) => {
        const [background, a, b] = FIELDS[(i + 1) % FIELDS.length];
        const dot = [a, b].includes("#FFF8E7") ? "#FFF8E7" : "#C8321F";
        return (
          <article key={n.slug}>
            <div className="pic" style={{ background }}>
              {n.photo ? (
                <Image src={n.photo} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" />
              ) : (
                <svg viewBox="0 0 264 264" aria-hidden="true" style={{ "--a": a, "--b": b, "--c": dot } as React.CSSProperties}><use href="#tent" /><use href="#dot" /></svg>
              )}
            </div>
            <p className="when">{formatDate(n.date)}</p>
            <h3>{n.title}</h3>
            <p>{n.summary}</p>
          </article>
        );
      })}
    </div>
  );
}
