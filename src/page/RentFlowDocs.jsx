// The four pages of the documentation. The address after # says which one is
// open (#docs/payments), so links can be shared and Back works.
import { useEffect, useState } from "react";
import { Callout, Code, Shot, Steps } from "./parts";
import { SECTIONS } from "./sections";
import Video from "./Video";

const PAGES = [["home", "Home"], ["guide", "Get started"], ["docs", "Docs"], ["support", "Support"]];

function readHash() {
  const [page, part = ""] = window.location.hash.slice(1).split("/");
  return { page: PAGES.some(([id]) => id === page) ? page : "home", part };
}

function Nav({ page }) {
  return (
    <header className="nav">
      <a className="nav-logo" href="#home" aria-label="RentFlow documentation, home">
        <img src="/favicon.svg?v=2" alt="" /><span>Rent<i>Flow</i> <small>Docs</small></span>
      </a>
      <nav className="nav-links" aria-label="Main">
        {PAGES.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={page === id ? "active" : ""} aria-current={page === id ? "page" : undefined}>{label}</a>
        ))}
      </nav>
    </header>
  );
}

// ── Home ────────────────────────────────────────────────────────────────────
const START = [
  ["#guide/landlord", "I'm a landlord", "Watch the 2-minute video, then set up your accounts, units and leases."],
  ["#guide/tenant", "I'm a tenant", "Watch the 2-minute video, then make your account and pay your rent."],
  ["#guide/developer", "I'm a developer", "Install RentFlow for a landlord and put it online."],
];
const FEATURES = [
  ["#docs/tenants", "Leases and monthly bills", "Add a lease once. RentFlow works out what is due and what is late every month."],
  ["#docs/payments", "Payments and balances", "Confirm transfers, record cash, and accept part of the rent with a new deadline."],
  ["#docs/pay-rent", "Receipts", "Tenants download a PDF for each accepted payment, with your business details."],
  ["#docs/maintenance", "Repairs", "Tenants send a photo and priority. You reply and update the status."],
  ["#docs/messages", "Messages and announcements", "Chat with one tenant, or tell everyone at once."],
  ["#docs/accounts", "Checked accounts", "Tenants confirm their email and you approve them before they get in."],
];

const Cards = ({ items }) => (
  <div className="cards">{items.map(([href, title, text]) => <a key={title} className="card" href={href}><h3>{title}</h3>{text}</a>)}</div>
);

function HomePage() {
  return (
    <main className="wrap">
      <div className="hero">
        <h1>Learn to use RentFlow</h1>
        <p>Guides for landlords, tenants and developers: from the first sign-in to collecting rent every month.</p>
        <div className="btns">
          <a className="btn primary" href="#guide">Get started</a>
          <a className="btn" href="#docs">Read the docs</a>
        </div>
      </div>
      <div className="home-shot"><Shot name="dashboard" alt="RentFlow's landlord dashboard" caption="The landlord's dashboard, with sample data." /></div>
      <div className="home-section"><h2>Who are you?</h2><Cards items={START} /></div>
      <div className="home-section"><h2>What you can do</h2><Cards items={FEATURES} /></div>
    </main>
  );
}

// ── Documentation ───────────────────────────────────────────────────────────
const GROUPS = [...new Set(SECTIONS.map((s) => s.group))];

function DocsPage({ part }) {
  const [active, setActive] = useState(part || SECTIONS[0].id);

  useEffect(() => {
    if (part) document.getElementById(part)?.scrollIntoView();
  }, [part]);

  // Marks the section being read in the menu
  useEffect(() => {
    const onScroll = () => {
      const passed = SECTIONS.filter((s) => document.getElementById(s.id).getBoundingClientRect().top < 170);
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive((atEnd ? SECTIONS : passed).at(-1)?.id ?? SECTIONS[0].id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Choosing the section that is already in the address scrolls to it again
  const jump = (id) => {
    if (window.location.hash === `#docs/${id}`) document.getElementById(id).scrollIntoView();
    else window.location.assign(`#docs/${id}`);
  };

  return (
    <div className="doc-layout">
      <nav className="doc-side" aria-label="Sections">
        {GROUPS.map((group) => (
          <div key={group}>
            <h2>{group}</h2>
            {SECTIONS.filter((s) => s.group === group).map((s) => (
              <a key={s.id} href={`#docs/${s.id}`} className={active === s.id ? "active" : ""} onClick={() => jump(s.id)}>{s.label}</a>
            ))}
          </div>
        ))}
      </nav>
      <div className="doc-jump">
        <select aria-label="Go to section" value={active} onChange={(e) => jump(e.target.value)}>
          {GROUPS.map((group) => (
            <optgroup key={group} label={group}>
              {SECTIONS.filter((s) => s.group === group).map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </optgroup>
          ))}
        </select>
      </div>
      <main className="doc-body">
        <h1 className="sr-only">RentFlow documentation</h1>
        {SECTIONS.map((s) => (
          <section key={s.id} id={s.id}>
            <h2>{s.title}</h2>
            {s.lead && <p className="lead">{s.lead}</p>}
            {s.body}
          </section>
        ))}
      </main>
    </div>
  );
}

// ── Get started ─────────────────────────────────────────────────────────────
const link = (section, text) => <a href={`#docs/${section}`}>{text}</a>;

const GUIDES = {
  landlord: { label: "I'm a landlord", note: "Set up and invite tenants", body: <>
    <Video id="landlord" />
    <Callout>Your developer gives you the address of your RentFlow and your sign-in details. The sign-up form only makes tenant accounts.</Callout>
    <h2>1. Set up your details</h2>
    <Steps items={[
      ["Sign in and change your password", "Settings, Security. Use a password that only you know."],
      ["Fill in Business Details", <>Your name, contact email, phone and address appear on receipts and payment emails. {link("settings", "More about Settings")}</>],
      ["Add your payment accounts", "Enter the GCash, Maya or bank accounts that tenants should pay into. Check every digit, then save."],
    ]} />
    <h2>2. Add your units</h2>
    <Steps items={[
      ["Open Properties and tap Add Property", <>Give each unit a name and its monthly rent. Leave the status as Available. {link("properties", "More about Properties")}</>],
    ]} />
    <h2>3. Bring in your tenants</h2>
    <Steps items={[
      ["Send them the address of your RentFlow", "They tap No account? Sign up, then confirm their email."],
      ["Approve them", "You get a notification. Open Tenants and tap Approve."],
      ["Add a lease", <>Choose the unit, start date, rent and due day. The monthly bills start by themselves. {link("tenants", "More about leases")}</>],
    ]} />
    <h2>4. Every month</h2>
    <Steps items={[
      ["Look at Rent to collect", "It shows who still has to pay. Send a reminder if needed."],
      ["Check pending payments", <>Find the money in your own account first, then tap Mark Paid. {link("payments", "More about Payments")}</>],
      ["Answer repairs and messages", "The numbers in the menu show what is new."],
    ]} />
  </> },
  tenant: { label: "I'm a tenant", note: "Pay rent and report problems", body: <>
    <Video id="tenant" />
    <h2>1. Make your account</h2>
    <Steps items={[
      ["Open the address from your landlord", "It works in the browser of any phone or computer. There is nothing to install."],
      ["Tap No account? Sign up", <>Enter your full name, an email you can open, and a password. {link("accounts", "See the password rules")}</>],
      ["Confirm your email", "Open the email from RentFlow and tap the button. Check Spam if you cannot find it."],
      ["Wait for approval", "The page opens by itself once your landlord approves you."],
    ]} />
    <h2>2. Pay your rent</h2>
    <Steps items={[
      ["Open Pay Rent and choose a method", "Your landlord's account number and name appear."],
      ["Send the money", "Use your GCash, Maya or bank app. RentFlow does not send money for you."],
      ["Log it in RentFlow", <>Enter the month, amount and reference number, add a screenshot and submit. {link("pay-rent", "See every step")}</>],
      ["Get your receipt", "Once your landlord confirms it, download the receipt from Payment History."],
    ]} />
    <h2>3. Good to know</h2>
    <Steps items={[
      ["Something broken?", <>Open Maintenance and send a request with a photo. {link("tenant-maintenance", "More")}</>],
      ["A question?", "Open Messages to write to your landlord."],
      ["Add an emergency contact", "Open Profile and tap Edit Profile."],
    ]} />
  </> },
  developer: { label: "I'm a developer", note: "Install and put it online", body: <>
    <Callout>You need Node.js 22.12 or newer, Git, a Firebase account, a GitHub account, a Vercel account and a Gmail account for sending.</Callout>
    <h2>1. Run it on your computer</h2>
    <Steps items={[
      ["Get the code", <Code>{`git clone <repository address>\ncd rental-app\nnpm install`}</Code>],
      ["Set up Firebase", <>Project, sign-in, database, rules, admin account and indexes. {link("firebase", "Follow the Firebase steps")}</>],
      ["Fill in .env", <>Copy <code>.env.example</code> to <code>.env</code> and add the six Firebase values. {link("environment", "All settings")}</>],
      ["Start it", <Code>npm run dev</Code>],
    ]} />
    <h2>2. Put it online</h2>
    <Steps items={[
      ["Push the code to GitHub and import it in Vercel", <>Vercel finds the settings by itself. Keep the <code>vercel.json</code> in the project; it makes page links and the email function work.</>],
      ["Add the environment variables", <>Include the three email values. {link("emails", "Set up Gmail")}</>],
      ["Deploy", "Deploy again whenever you change a variable. New values are not used before that."],
      ["Add the site to Firebase", "Authentication, Settings, Authorized domains."],
    ]} />
    <Callout type="warn">Are you selling it? Vercel's free Hobby plan is meant for personal, non-commercial use. Check their current terms and choose a paid plan or another host.</Callout>
    <h2>3. Check it before you hand it over</h2>
    <Steps items={[
      ["Sign up as a test tenant", "The confirm email should come from RentFlow, not from Firebase."],
      ["Approve them and add a lease", "The landlord should get a notification about the sign-up. If not, check adminUid."],
      ["Log a payment and confirm it", "Then download the receipt and try Send Email to Tenant."],
      ["Reset a password", "Use Forgot password with the test account."],
      ["Remove the test data", "Then give the landlord their sign-in details and ask them to change the password."],
    ]} />
  </> },
};

function GuidePage({ part }) {
  const track = GUIDES[part] ? part : "landlord";
  return (
    <main className="wrap">
      <div className="page-head"><h1>Get started</h1><p>Choose who you are to see your steps.</p></div>
      <div className="tracks">
        {Object.entries(GUIDES).map(([id, g]) => (
          <button key={id} type="button" aria-pressed={track === id} onClick={() => { window.location.assign(`#guide/${id}`); }}><b>{g.label}</b>{g.note}</button>
        ))}
      </div>
      {/* key: a new player for each guide, so one never keeps the other's video */}
      <div className="guide" key={track}>{GUIDES[track].body}</div>
    </main>
  );
}

// ── Support ─────────────────────────────────────────────────────────────────
const FAQ = [
  ["Tenants", [
    ["I did not get the confirm or reset email", "Look in Spam first and check that the address is right. Then tap Send again. If you signed up with a wrong address, sign out and sign up again with the right one."],
    ["It says Waiting for approval", "Your email is confirmed, and your landlord still has to approve you. The page opens by itself when they do."],
    ["The link no longer works", "Each link works once and expires. Ask for a new one and open the latest email."],
    ["My dashboard says No property assigned yet", "Your landlord still has to add your lease. Send them a message."],
    ["I paid, but it still says Pending", "Your landlord has to check the money and confirm it. Message them if it takes long."],
    ["I cannot tap Submit Payment", "Choose a method, then tick the box that says you checked the account. If there is already a payment for that month, a red note says so."],
    ["I see Payment accounts have not been set up yet", "Your landlord has not entered any account. Ask them how to pay."],
  ]],
  ["Landlords", [
    ["The Approve button does not work", "The tenant has not confirmed their email yet. Ask them to open the link in the email from RentFlow."],
    ["Rent to collect is empty", "Bills come from leases. Add one for each tenant on the Tenants page."],
    ["I cannot change or delete a unit", "It has a running lease. End the lease on the Tenants page first."],
    ["How do I change the rent?", "End the lease and create a new one with the new rent."],
    ["Can I clear my business details?", "Yes. Clear the fields in Settings and save. Tenants stop seeing them right away."],
    ["Send Email to Tenant says it was just sent", "Wait at least 20 seconds. Each payment can be emailed five times an hour."],
    ["A tenant forgot their password", "They can tap Forgot password? on the login page. You never need to know their password."],
    ["I turned on Maintenance Mode. Am I locked out?", "No. It only stops tenants. Sign in as usual and turn it off in Settings."],
  ]],
  ["Developers", [
    ["The screen stays empty after I start the app", "Check that all six VITE_FIREBASE values are in .env, then start the app again. The browser console names the missing ones."],
    ["The account keeps loading after sign-in", "The users document for that account is missing or has no role. Its ID must be the UID from Authentication."],
    ["The landlord gets no notifications from tenants", "Set adminUid in appSettings/maintenanceMode to the landlord's UID."],
    ["Lists are empty and the console mentions an index", "Create the indexes from the Firebase setup. The link in the console error does it for you."],
    ["The console says permission-denied", "Publish the firestore.rules file that belongs to your version of the app."],
    ["Emails come from Firebase instead of RentFlow", "Check FIREBASE_SERVICE_ACCOUNT, GMAIL_USER and GMAIL_APP_PASSWORD in Vercel, then deploy again."],
  ]],
];

function SupportPage() {
  return (
    <main className="wrap">
      <div className="page-head"><h1>Support</h1><p>Look for your question first. It is usually the quickest way.</p></div>
      <div className="faq">
        {FAQ.map(([group, items]) => (
          <div key={group}>
            <h2>{group}</h2>
            {items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        ))}
        <h2>Still stuck?</h2>
        <p style={{ marginBottom: 14 }}>Tenants: please ask your landlord first. For setup help and bug reports, contact the developer.</p>
        <div className="contacts">
          <div className="card"><h3>Email</h3><a href="mailto:pawafuru04@gmail.com">pawafuru04@gmail.com</a></div>
          <div className="card"><h3>Phone, SMS, Viber or WhatsApp</h3><a href="tel:+639054024265">0905 402 4265</a></div>
        </div>
      </div>
    </main>
  );
}

// ── App ─────────────────────────────────────────────────────────────────────
export default function RentFlowDocs() {
  const [{ page, part }, setPlace] = useState(readHash);

  useEffect(() => {
    const onHash = () => setPlace(readHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (!(page === "docs" && part)) window.scrollTo({ top: 0, behavior: "instant" });
  }, [page, part]);

  return (
    <>
      <Nav page={page} />
      {page === "home" && <HomePage />}
      {page === "guide" && <GuidePage part={part} />}
      {page === "docs" && <DocsPage part={part} />}
      {page === "support" && <SupportPage />}
      <footer className="footer">RentFlow documentation. Pictures show sample data.</footer>
    </>
  );
}
