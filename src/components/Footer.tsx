import Image from "next/image";
import Link from "next/link";
import { getSettings, TBA } from "@/lib/content";

export async function Footer() {
  const { generalEmail } = await getSettings();
  return (
    <footer>
      <div className="kente" />
      <div className="band foot">
        <div>
          <Image src="/img/achn-logo-on-green.svg" width={220} height={75} alt="ACHN, Africa Consumer Health Network" unoptimized />
          <p>Under one tent, we grow.</p>
        </div>
        <div>
          <h2>The network</h2>
          <ul>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/about#executives">Executives</Link></li>
            <li><Link href="/what-we-do">What We Do</Link></li>
            <li><Link href="/news-and-events">News and Events</Link></li>
          </ul>
        </div>
        <div>
          <h2>Take part</h2>
          <ul>
            <li><Link href="/register">Register your company</Link></li>
            <li><Link href="/partner-with-us">Register as a partner</Link></li>
            <li><Link href="/membership">Membership</Link></li>
            <li><Link href="/partners">Partners</Link></li>
            <li><Link href="/resources">Resources</Link></li>
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <p>{generalEmail || `Email: ${TBA.toLowerCase()}`}</p>
          <ul>
            <li><Link href="/contact">Contact us</Link></li>
            <li><Link href="/privacy">Privacy notice</Link></li>
          </ul>
        </div>
      </div>
      <div className="small legal">© {new Date().getFullYear()} Africa Consumer Health Network</div>
    </footer>
  );
}
