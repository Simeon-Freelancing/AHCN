import Link from "next/link";
import { Banner, JoinCall } from "@/components/blocks";
import { Drawing } from "@/components/Drawing";

export const metadata = { title: "What We Do" };

export default function WhatWeDo() {
  return (
    <>
<Banner page="whatWeDo" colour="indigo" subject="in-crate" theme="onIndigoOrRed" />
<section className="band prog white" id="capital"><Drawing subject="in-coins" theme="onLight" />
<div>
<h2>Capital readiness and introductions</h2>
<p className="lead">We help members prepare, then introduce them to institutions that fit.</p>
<ul className="ticks">
<li>A curated guide to grants, loans and investors.</li>
<li>A review of your pitch and supporting documents before a funder sees them.</li>
<li>Introductions to banks, investors and grant bodies whose criteria you meet.</li>
</ul>
</div>
</section>
<section className="band prog gold" id="markets"><Drawing subject="in-crate" theme="onGold" />
<div>
<h2>Market and partnership development</h2>
<p className="lead">We look for the organizations, in Nigeria and abroad, that can help members reach more people.</p>
<ul className="ticks">
<li>Suppliers, distributors and buyers.</li>
<li>Software and technology providers.</li>
<li>Marketing and visibility partners.</li>
<li>Foreign companies looking for a way into the market.</li>
</ul>
</div>
</section>
<section className="band prog" id="exchange"><Drawing subject="in-pair" theme="onLight" />
<div>
<h2>Member business exchange</h2>
<p className="lead">The nearest customer or supplier may already be in the network.</p>
<ul className="ticks">
<li>A directory of what each member offers and needs.</li>
<li>Matches between businesses with complementary services.</li>
<li>Encouragement to buy from, supply and bid with one another.</li>
</ul>
</div>
</section>
<section className="band red">
<div className="two">
<h2>What we do not do</h2>
<div>
<p className="lead">We are not a fund, a lender, an investment adviser or a sales agent.</p>
<p>Our part ends after preparation and an introduction. We take no fee, commission or equity from any funding or deal that follows. We cannot guarantee an outcome, and members and partners make their own decisions.</p>
</div>
</div>
</section>
<section className="band white">
<h2>What comes next</h2>
<p className="lead" style={{ marginTop: 14 }}>As the three programmes grow, we plan to add more.</p>
<div className="gap">
<ul className="rows">
<li>
<h3>Training</h3>
<p>Practical learning for member businesses.</p></li>
<li>
<h3>Certification</h3>
<p>Recognition for consumer health professionals.</p></li>
<li>
<h3>Advocacy and education</h3>
<p>Helping the public and policymakers understand what consumer health is.</p></li>
<li>
<h3>More countries</h3>
<p>Taking the network beyond Nigeria to other African markets.</p></li>
</ul>
</div>
</section>
<JoinCall />
    </>
  );
}
