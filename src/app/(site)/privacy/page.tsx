import Link from "next/link";
import { formatDate, getSettings, TBA } from "@/lib/content";

export const metadata = { title: "Privacy notice" };

export default async function Privacy() {
  const settings = await getSettings();
  const contact = settings.generalEmail ? `write to ${settings.generalEmail}` : "use the contact form";
  return (
    <>
<section className="band white">
<div className="prose">
<h1>Privacy notice</h1>
<p className="lead" style={{ marginTop: 18 }}>This notice explains what personal data Africa Consumer Health Network (ACHN) collects through this website, why we collect it and what rights you have. It follows the Nigeria Data Protection Act 2023.</p>
<p className="small">Effective date: {settings.privacyDate ? formatDate(settings.privacyDate) : TBA.toLowerCase()}</p>
<h2>Who is responsible</h2>
<p>ACHN decides how and why your data is used. For any question about it, {contact}. Postal address: {settings.postalAddress || TBA.toLowerCase()}.</p>
<h2>What we collect</h2>
<ul className="ticks">
<li><b>Company registration:</b> your name, company, role, email address, what the business does and the help it needs.</li>
<li><b>Partner registration:</b> your name, organization, role, email address, the kind of partner you are, what your organization does and how you would like to work with us.</li>
<li><b>Contact form:</b> your name, email address, subject and message.</li>
</ul>
<p>Please do not send health records or other sensitive personal information through these forms.</p>
<h2>Why we use it, and our lawful basis</h2>
<div className="rows">
<div><b>To review your registration and tell you the outcome</b>
<p>Your consent, and the steps you ask us to take before membership or partnership.</p>
</div>
<div><b>To answer your questions</b>
<p>Your consent.</p>
</div>
<div><b>To introduce you to a funder, partner or member</b>
<p>Your consent, which we ask for separately before each introduction.</p>
</div>
<div><b>To keep records and prevent misuse</b>
<p>Our legitimate interest in running the network properly, and any legal duty that applies.</p>
</div>
</div>
<p>The registration forms need every field that is not marked optional. Without them we cannot review your request.</p>
<h2>Who sees it</h2>
<p>Only the ACHN team members who handle registrations and enquiries, and the service providers that run our website, forms and email on our instructions. We may share data with a public authority where the law requires it. We do not sell personal data.</p>
<h2>Transfers outside Nigeria</h2>
<p>Some service providers may store data in other countries. When that happens, we transfer it only where the Act allows, for example where the recipient is bound to protect it adequately.</p>
<h2>How long we keep it</h2>
<div className="rows">
<div><b>Registrations that are not approved</b>
<p>12 months after we tell you the outcome.</p>
</div>
<div><b>Approved registrations</b>
<p>For as long as you are a member or partner, and up to six years afterwards for our records.</p>
</div>
<div><b>Contact messages</b>
<p>12 months after our last reply.</p>
</div>
</div>
<h2>Your rights</h2>
<ul className="ticks">
<li>Ask whether we hold your data and receive a copy in a common electronic format.</li>
<li>Have wrong or outdated data corrected.</li>
<li>Have data deleted, or its use restricted, where the Act provides for it.</li>
<li>Withdraw your consent at any time. This does not affect what we did before.</li>
<li>Object to our use of your data.</li>
</ul>
<p>To use a right, {contact}. You may also complain to the <a href="https://ndpc.gov.ng/">Nigeria Data Protection Commission</a>.</p>
<h2>Automated decisions</h2>
<p>People review every registration. We do not use automated decision-making or profiling.</p>
<h2>Cookies and browser storage</h2>
<p>This website uses no advertising or tracking cookies. The funding checklist saves your ticks in your own browser, and we cannot see them.</p>
<h2>Security and changes</h2>
<p>We limit who can see your data and take reasonable steps to protect it. If we change this notice, we will post the new version here with a new date.</p>
</div>
</section>
    </>
  );
}
