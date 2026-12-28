import { Banner } from "@/components/blocks";
import { SiteForm } from "@/components/SiteForm";
import { getSettings, TBA } from "@/lib/content";

export const metadata = { title: "Contact" };

export default async function Contact() {
  const s = await getSettings();
  const details = [
    ["General questions", s.generalEmail],
    ["Membership", s.membershipEmail],
    ["Partnerships", s.partnershipEmail],
    ["Phone", s.phone],
    ["Office", s.office],
  ];
  return (
    <>
      <Banner page="contact" colour="gold" subject="in-mail" theme="onGold" />
      <section className="band white">
        <div className="formwrap">
          <div>
            <h2 style={{ marginBottom: 28 }}>Send a message</h2>
            <SiteForm id="contact" />
          </div>
          <aside className="panel">
            <h2>Write to us</h2>
            <ul>
              {details.map(([label, value]) => <li key={label}><b>{label}</b><br />{value || TBA}</li>)}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
