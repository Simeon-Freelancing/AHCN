import Link from "next/link";
import { Banner } from "@/components/blocks";

export const metadata = { title: "Partners" };

export default function Partners() {
  return (
    <>
<Banner page="partners" colour="red" subject="in-person" theme="onRed"><div className="btns"><Link className="btn lit" href="/partner-with-us">Register as a partner</Link></div></Banner>
<section className="band white">
<h2>Who we work with</h2>
<div className="gap">
<ul className="rows">
<li>
<h3>Funders</h3>
<p>Banks, investors and grant bodies. Share your criteria and the reasons applications usually fail, and we will send you businesses that match.</p></li>
<li>
<h3>Commercial partners</h3>
<p>Suppliers, distributors, buyers, software companies and marketing firms. Tell us which products, services or markets interest you.</p></li>
<li>
<h3>Foreign partners</h3>
<p>Companies and trade bodies that want to work with Nigerian consumer health businesses.</p></li>
<li>
<h3>Sponsors, donors and development organizations</h3>
<p>Tell us which programme fits your priorities.</p></li>
</ul>
</div>
</section>
<section className="band indigo">
<div className="two">
<h2>What partners gain</h2>
<ul className="ticks">
<li>Better-prepared applicants that match your criteria.</li>
<li>One entry point to a sector that is hard to map.</li>
<li>A clearer view of what the sector can do.</li>
<li>A seat in the partner forum, which advises our board.</li>
</ul>
</div>
</section>
<section className="band">
<div className="two">
<h2>Clear terms for everyone</h2>
<div>
<p>Partners support the network without voting in it. We name our sponsors and donors publicly, and support never buys influence over introductions or decisions.</p>
<p>We take no fee, commission or equity from deals between partners and members.</p>
</div>
</div>
</section>
<section className="band green">
<h2>How partner registration works</h2>
<ol className="steps gap">
<li>
<h3>Register</h3>
<p>Tell us who you are and what you would like to do.</p></li>
<li>
<h3>We review</h3>
<p>We look at how your aims fit our members’ needs.</p></li>
<li>
<h3>We write to you</h3>
<p>We email you to say whether you are approved or not.</p></li>
<li>
<h3>Agree the details</h3>
<p>If approved, you may start the procedure to become a full partner.</p></li>
</ol>
<div className="btns gap"><Link className="btn lit" href="/partner-with-us">Register as a partner</Link>
</div>
</section>
    </>
  );
}
