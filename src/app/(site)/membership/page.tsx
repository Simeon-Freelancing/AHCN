import Link from "next/link";
import { Banner } from "@/components/blocks";
import { reader } from "@/lib/content";

export const metadata = { title: "Membership" };

export default async function Membership() {
  const faqs = await reader.singletons.faqs.readOrThrow();
  return (
    <>
<Banner page="membership" colour="gold" subject="in-pair" theme="onGold"><div className="btns"><Link className="btn" href="/register">Register your company</Link></div></Banner>
<section className="band white">
<div className="two">
<h2>What members get</h2>
<ul className="ticks">
<li><b>Capital.</b> Help preparing your documents, then introductions to suitable funders.</li>
<li><b>Markets.</b> Links to suppliers, distributors, buyers and technology providers.</li>
<li><b>Members.</b> A directory for finding customers and collaborators in the network.</li>
<li><b>A vote.</b> A say in who sits on the board and how the network is run.</li>
</ul>
</div>
</section>
<section className="band">
<h2>Who can join</h2>
<div className="gap">
<ul className="rows">
<li>
<h3>Startup member</h3>
<p>Early-stage consumer health businesses. Voting.</p></li>
<li>
<h3>Organization member</h3>
<p>Established manufacturers, distributors, retailers, service companies and nonprofits working in consumer health. Voting.</p></li>
</ul>
</div>
<p className="gap">Banks, investors, grant bodies and other supporting institutions join as <Link href="/partners">partners</Link>, without a vote. This keeps control with the sector.</p>
</section>
<section className="band green">
<h2>From registration to membership</h2>
<ol className="steps gap">
<li>
<h3>Register</h3>
<p>Fill in the short form for companies or partners.</p></li>
<li>
<h3>We review</h3>
<p>We check that your organization fits the network.</p></li>
<li>
<h3>We write to you</h3>
<p>We email you to say whether you are approved or not.</p></li>
<li>
<h3>Begin full membership</h3>
<p>If approved, you may start the procedure for full membership.</p></li>
</ol>
<div className="btns gap"><Link className="btn lit" href="/register">Register your company</Link>
</div>
</section>
<section className="band white">
<div className="two">
<div>
<h2>Our code of conduct</h2>
</div>
<div>
<p className="lead">Every member agrees to make honest health claims, respect confidentiality and deal fairly with other members.</p>
</div>
</div>
</section>
<section className="band">
<h2>Questions about membership</h2>
<div className="gap">{faqs.items.map((f, i) => (<details key={f.question} open={i === 0}>
<summary>{f.question}</summary>
<p>{f.answer}</p>
</details>))}</div>
</section>
    </>
  );
}
