import Link from "next/link";
import { Banner } from "@/components/blocks";
import { SiteForm } from "@/components/SiteForm";

export const metadata = { title: "Register your company" };

export default function Register() {
  return (
    <>
      <Banner page="register" colour="gold" subject="dot" theme="onGold" />
      <section className="band white">
        <div className="formwrap">
          <SiteForm id="company" />
          <aside className="panel">
            <h2>What happens next</h2>
            <ul>
              <li>We review every registration.</li>
              <li>We email you to say whether you are approved or not.</li>
              <li>If approved, you may start the procedure for full membership.</li>
            </ul>
            <p style={{ marginTop: 16 }}>Not a consumer health business? <Link href="/partner-with-us">Register as a partner</Link>.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
