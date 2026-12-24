import Image from "next/image";
import Link from "next/link";
import portrait from "../../../public/images/profile.jpg";

export default function About() {
  return (
    <section id="about" className="content-section" aria-labelledby="about-title">
      <div className="portrait-frame">
        <Image src={portrait} alt="Ruj Michael Garcia" className="portrait" loading="eager"
          sizes="(max-width: 760px) 128px, 280px" />
      </div>
      <div className="section-content">
        <h2 id="about-title">About me</h2>
        <p className="about-lead">
          I’m Ruj Michael Garcia. I build the interfaces people use and the APIs and databases behind them.
        </p>
        <p>
          I pay close attention to what happens when people interact with an app.
          In <Link href="/projects/expense-tracker">Expense Tracker</Link>, switching dates quickly
          shouldn’t leave yesterday’s total on screen. In <Link href="/projects/lost-and-found">Lost &amp; Found</Link>,
          sharing a listing should keep the owner’s phone number and email private.
        </p>
      </div>
    </section>
  );
}
