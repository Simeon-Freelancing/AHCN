import Link from "next/link";
import { Banner } from "@/components/blocks";
import { Checklist } from "@/components/Checklist";
import { reader } from "@/lib/content";

export const metadata = { title: "Resources" };

export default async function Resources() {
  const checklist = await reader.singletons.checklist.readOrThrow();
  return (
    <>
<Banner page="resources" colour="green" subject="in-papers" theme="onDarkGreen" />
<section className="band gold"><Checklist items={checklist.items} /></section>
<section className="band white">
<h2>Official sources in Nigeria</h2>
<p style={{ marginTop: 14 }}>These are independent public bodies. Listing them here is for information only.</p>
<ul className="rows links gap">
<li><a href="https://www.cac.gov.ng/">Corporate Affairs Commission</a>
<p>Company and business name registration.</p></li>
<li><a href="https://nafdac.gov.ng/">NAFDAC</a>
<p>Rules and guidelines for registering food, medicines, supplements and cosmetics.</p></li>
<li><a href="https://pcn.gov.ng/">Pharmacy Council of Nigeria</a>
<p>Registration of pharmacists and pharmacy premises.</p></li>
<li><a href="https://smedan.gov.ng/">SMEDAN</a>
<p>The federal agency for small and medium businesses.</p></li>
<li><a href="https://www.boi.ng/smes/">Bank of Industry</a>
<p>Loan products for small and medium businesses.</p></li>
<li><a href="https://nepc.gov.ng/">Nigerian Export Promotion Council</a>
<p>Exporter registration and support.</p></li>
<li><a href="https://ndpc.gov.ng/">Nigeria Data Protection Commission</a>
<p>Guidance on handling customers’ personal data.</p></li>
</ul>
</section>
<section className="band">
<div className="two">
<h2>For members</h2>
<div>
<ul className="ticks">
<li>The funding guide, covering grants, loans and investors.</li>
<li>The partner guide, covering supply, distribution and technology.</li>
<li>The member directory, showing what each business offers and needs.</li>
</ul>
<p style={{ marginTop: 16 }}><Link href="/membership">See membership</Link></p>
</div>
</div>
</section>
    </>
  );
}
