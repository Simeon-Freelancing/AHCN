import Link from "next/link";
import { JoinCall, NewsCards } from "@/components/blocks";
import { Drawing } from "@/components/Drawing";
import { HeroArt } from "@/components/HeroArt";
import { getBanner } from "@/lib/content";

const SECTORS = [["jar", "Vitamins and supplements"], ["tube", "Personal care"], ["test", "Self-testing"], ["shop", "Retail pharmacy"], ["phone", "Digital health and wearables"], ["stones", "Wellness services and therapies"]];

export default async function Home() {
  const { title, lead } = await getBanner("home");
  return (
    <>
      <section className="band hero gold">
        <div>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
          <div className="btns">
            <Link className="btn" href="/register">Register your company</Link>
            <Link className="btn line" href="/partner-with-us">Partner with us</Link>
          </div>
        </div>
        <HeroArt />
      </section>
      <div className="kente" />

      <section className="band white">
        <div className="two">
          <h2>Consumer health is the care people choose for themselves</h2>
          <p className="lead">It covers the products and services people pick and use for their own everyday health. The businesses behind them are our members.</p>
        </div>
        <ul className="six gap">
          {SECTORS.map(([icon, label]) => (
            <li key={icon}>
              <svg viewBox="0 0 96 96" aria-hidden="true"><use href={`#ic-${icon}`} /></svg>
              <h3>{label}</h3>
            </li>
          ))}
        </ul>
      </section>

      <section className="progs" aria-label="What we do">
        <article className="green">
          <h3>Capital readiness and introductions</h3>
          <p>We review your pitch and documents, then introduce you to funders that suit your business.</p>
          <p><Link href="/what-we-do#capital">How we help with funding</Link></p>
          <Drawing subject="in-coins" theme="onDarkGreen" />
        </article>
        <article className="indigo">
          <h3>Market and partnership development</h3>
          <p>We find Nigerian and foreign organizations that can supply, distribute, buy, promote or provide technology.</p>
          <p><Link href="/what-we-do#markets">How we open markets</Link></p>
          <Drawing subject="in-crate" theme="onIndigoOrRed" />
        </article>
        <article className="red">
          <h3>Member business exchange</h3>
          <p>Our members buy from, supply and bid with one another, starting from what each one offers and needs.</p>
          <p><Link href="/what-we-do#exchange">How members trade</Link></p>
          <Drawing subject="in-pair" theme="onRed" />
        </article>
      </section>

      <section className="band">
        <div className="two">
          <div><h2>Why we call it a tent</h2></div>
          <div>
            <p className="lead">Our logo shows people coming together to cover the one person at the center. That is our work. We protect and nurture consumer health businesses so that they can survive, thrive and grow.</p>
            <p><Link href="/about">More about the network</Link></p>
          </div>
        </div>
        <div className="two gap">
          <div>
            <h3>For companies</h3>
            <p>Our members range from young startups to established manufacturers, distributors, retailers and service companies. A small company is easier to find, assess and trust when it stands with its sector.</p>
            <p><Link href="/membership">See membership</Link></p>
          </div>
          <div>
            <h3>For partners</h3>
            <p>Our partners bring finance, supply, technology and market access. They gain one entry point to a sector that is hard to map, and meet businesses that have prepared.</p>
            <p><Link href="/partners">See how partners work with us</Link></p>
          </div>
        </div>
      </section>

      <section className="band white">
        <h2>Latest news</h2>
        <NewsCards limit={3} />
        <p className="gap"><Link href="/news-and-events">All news and events</Link></p>
      </section>
      <JoinCall />
      <section className="band">
        <div className="two">
          <h2>Your details are safe with us</h2>
          <p>We ask only for what we need to review a registration or answer a question, and we never sell it. Read our <Link href="/privacy">privacy notice</Link>.</p>
        </div>
      </section>
    </>
  );
}
