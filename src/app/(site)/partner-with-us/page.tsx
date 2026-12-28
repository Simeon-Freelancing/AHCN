import Link from "next/link";
import { Banner } from "@/components/blocks";
import { SiteForm } from "@/components/SiteForm";

export const metadata = { title: "Register as a partner" };

export default function PartnerWithUs() {
  return (
    <>
      <Banner page="partnerWithUs" colour="red" subject="dot" theme="onRed" />
      <section className="band white">
        <div className="formwrap">
          <SiteForm id="partner" />
          <aside className="panel">
            <h2>What happens next</h2>
            <ul>
              <li>We review every registration.</li>
              <li>We email you to say whether you are approved or not.</li>
              <li>If approved, you may start the procedure to become a full partner.</li>
            </ul>
            <p style={{ marginTop: 16 }}>Run a consumer health business? <Link href="/register">Register your company</Link>.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
