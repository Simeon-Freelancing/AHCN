import { Banner, People } from "@/components/blocks";
import { reader } from "@/lib/content";

export const metadata = { title: "About" };

export default async function About() {
  const facts = await reader.singletons.facts.readOrThrow();
  const executives = await reader.singletons.executives.readOrThrow();
  return (
    <>
<Banner page="about" colour="green" subject="in-person" theme="onDarkGreen" />
<section className="band white">
<div className="two">
<div>
<h2>Growing alone is harder</h2>
</div>
<div>
<p className="lead">A single young company is a small borrower, a small buyer and an unfamiliar name.</p>
<p>An organized group is easier for a bank, a distributor or a foreign supplier to find, assess and work with. ACHN gives consumer health that group, starting in Nigeria.</p>
</div>
</div>
<div className="figs gap">{facts.items.map((f) => (<div key={f.figure}><strong>{f.figure}</strong>
<p>{f.text}</p>
<p className="small">{f.sourceNote} {f.sourceUrl ? <a href={f.sourceUrl}>{f.sourceName}</a> : f.sourceName}</p>
</div>))}</div>
</section>
<section className="band">
<h2>Three roles we play</h2>
<div className="gap">
<ul className="rows">
<li>
<h3>Representative body</h3>
<p>We give a scattered sector a shared identity and one point of contact.</p></li>
<li>
<h3>Broker</h3>
<p>We close the gap in information and trust between businesses and the institutions that could finance, supply, distribute or promote them.</p></li>
<li>
<h3>Marketplace of members</h3>
<p>We help businesses find customers, suppliers and collaborators inside the network.</p></li>
</ul>
</div>
</section>
<section className="band white" id="executives">
<div style={{ textAlign: "center" }}>
<h2>Our Executives</h2>
</div><People people={executives.top} className="exec top gap" /><People people={executives.others} className="exec" start={2} />
</section>
<section className="band">
<h2>How we are governed</h2>
<div className="gap">
<ul className="rows">
<li>
<h3>General assembly</h3>
<p>All voting members. It elects the board, approves the accounts and amends the constitution.</p></li>
<li>
<h3>Board</h3>
<p>Sets direction, oversees money and appoints the secretariat. No single company or interest group holds the majority.</p></li>
<li>
<h3>Secretariat</h3>
<p>A small team that runs programmes, records and communication.</p></li>
<li>
<h3>Working groups</h3>
<p>Members who guide each of our three programmes.</p></li>
<li>
<h3>Partner forum</h3>
<p>Partners who advise the board without voting.</p></li>
</ul>
</div>
</section>
<section className="band green">
<div className="two">
<h2>Independent by design</h2>
<ul className="ticks">
<li>We earn nothing from the funding or deals we introduce.</li>
<li>Grants, donations and sponsorship fund our work, and any surplus goes back into our programmes.</li>
<li>Sponsors and donors are named publicly and gain no control over introductions or decisions.</li>
<li>Members receive a yearly summary of income and spending.</li>
</ul>
</div>
</section>
    </>
  );
}
