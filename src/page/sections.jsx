// The text of the Documentation page. Each entry is one section; the menu is
// made from this list. Links look like #docs/payments.
import { Badge, Callout, Code, Flow, Shot, Steps, Table } from "./parts";

export const SECTIONS = [
  // ── Start ──────────────────────────────────────────────────────────────
  { id: "overview", group: "Start", label: "Overview", title: "What RentFlow does", body: <>
    <p>RentFlow is a web app for a landlord and their tenants. The landlord manages units, leases, rent, repairs and announcements. Tenants see their lease, log their rent payments and report problems. It works in any browser on a phone, tablet or computer.</p>
    <p>There are two areas, and people land in the right one when they sign in:</p>
    <Table head={["Who", "What they can do"]} rows={[
      ["Admin (the landlord)", "Everything: units, tenants, leases, payments, repairs, announcements, messages and settings"],
      ["Tenant", "Only their own lease, payments, repair requests, messages and profile"],
    ]} />
    <p>Changes show up on other people's screens by themselves. When you save a new GCash number, for example, tenants who have Pay Rent open see it right away.</p>
    <Callout><strong>Payments happen outside RentFlow.</strong> Tenants send the money with GCash, Maya or their bank, then log the transfer in the app. RentFlow keeps the record; it never holds or moves money.</Callout>
    <Callout>Each copy of RentFlow is for one landlord. The names, units and amounts in the pictures here are samples.</Callout>
  </> },
  { id: "accounts", group: "Start", label: "Accounts and sign-in", title: "Accounts and sign-in", body: <>
    <p>Tenants make their own account. It opens only after two checks: the tenant proves the email is theirs, and the landlord approves them.</p>
    <Flow items={[["Sign up", "Name, email, password"], ["Confirm email", "Open the link we send"], ["Approval", "Landlord taps Approve"], ["Ready", "The dashboard opens"]]} />
    <Shot name="signup" alt="Sign up form with the three password rules ticked" caption="The password rules get a tick as you type." />
    <h3>Password rules</h3>
    <ul>
      <li>At least 8 characters</li>
      <li>At least one letter and one number</li>
      <li>It cannot contain the name part of your email</li>
    </ul>
    <h3>Forgot your password?</h3>
    <Steps items={[
      ["Tap Forgot password? on the login page", "Enter your email and tap Send reset link."],
      ["Open the email from RentFlow", "Check Spam if it is not there after a few minutes. The link works once and expires in about an hour."],
      ["Choose a new password", "Then sign in with it. Other devices that were signed in are signed out within an hour."],
    ]} />
    <Callout>For privacy, the page says the same thing whether or not the email has an account.</Callout>
    <h3>Changing your email</h3>
    <p>The landlord can change their sign-in email under Settings, Account. RentFlow sends a link to the new address first. Tenants cannot change theirs in the app.</p>
  </> },
  { id: "themes", group: "Start", label: "Themes and phone use", title: "Themes and phone use", body: <>
    <p>Everyone can pick a look under <strong>Settings, Appearance</strong>. It is saved on your account and does not change anyone else's.</p>
    <ul>
      <li><strong>Midnight Estate</strong> is dark and compact.</li>
      <li><strong>Aurora Residence</strong> is bright and roomy.</li>
    </ul>
    <Shot name="dashboard-aurora" alt="Landlord dashboard in the bright Aurora Residence theme" caption="The dashboard in Aurora Residence." />
    <h3>On a phone</h3>
    <p>The menu moves to the bottom of the screen. The page you are on is marked with a filled button. Tap <strong>More</strong> for the other pages; it stays marked while you are on one of them.</p>
  </> },

  // ── Landlord ───────────────────────────────────────────────────────────
  { id: "dashboard", group: "For landlords", label: "Dashboard", title: "Dashboard", lead: "Your properties and collections at a glance.", body: <>
    <Shot name="dashboard" alt="Landlord dashboard with revenue, overdue rent, properties, tenants and the collections chart" />
    <Table head={["Part", "What it shows"]} rows={[
      ["Total revenue", "All money you have accepted, including partial and balance payments. Pending payments are not counted."],
      ["Overdue rent", "Unpaid bills that are past their due date, added up from your leases"],
      ["Properties", "How many units you have and how many are available"],
      ["Active tenants", "Tenants with a unit, and how many sign-ups are waiting for your approval"],
      ["Collections", "Money received in each of the last 12 months, compared with last month"],
      ["Occupancy", "Occupied, available and under maintenance. Tap a colour to see its number."],
      ["Payment status", "How many payments are paid, pending, partial or overdue"],
      ["Property performance", "The five units that brought in the most"],
      ["Recent payments", "The latest six"],
    ]} />
  </> },
  { id: "properties", group: "For landlords", label: "Properties", title: "Properties", lead: "Add your units and see who lives in them.", body: <>
    <Shot name="properties" alt="List of units with rent, due day, tenant and status" />
    <h3>Add a unit</h3>
    <Steps items={[
      ["Tap Add Property", "The name and monthly rent are required. You can add the address, bedrooms, bathrooms, due day and a description."],
      ["Leave the status as Available", "Creating a lease later marks the unit as occupied and fills in the tenant for you."],
      ["Save", "The unit can now be chosen for a lease."],
    ]} />
    <p>You can also type a tenant's name on the unit when they have no account yet. They will show on the Tenants page, but without monthly bills.</p>
    <Table head={["Status", "Meaning"]} rows={[
      [<Badge color="green">Occupied</Badge>, "Someone lives there"],
      [<Badge>Available</Badge>, "Ready for a new tenant"],
      [<Badge color="amber">Maintenance</Badge>, "Not for rent right now, for example during repairs"],
    ]} />
    <Callout type="warn"><strong>A unit with a running lease is protected.</strong> End the lease on the Tenants page before you change its tenant or status, or delete it. Deleting a unit cannot be undone; its payment records stay.</Callout>
  </> },
  { id: "tenants", group: "For landlords", label: "Tenants and leases", title: "Tenants and leases", lead: "Approve sign-ups and manage leases.", body: <>
    <Shot name="tenants" alt="Tenants page with one sign-up waiting for approval" />
    <h3>Approve a new tenant</h3>
    <p>You get a notification once a new tenant has confirmed their email. Open <strong>Tenants</strong>, check that you know the person, and tap <strong>Approve</strong>. The button stays off until their email is confirmed.</p>
    <p><strong>Block</strong> stops someone from using the app until you approve them again. A blocked tenant's lease keeps running until you end it.</p>
    <h3>Create a lease</h3>
    <p>The lease is what makes the monthly bills. Without one, RentFlow cannot tell what is due or late.</p>
    <Steps items={[
      ["Tap Add lease next to the tenant", "They must be approved first."],
      ["Choose the unit and fill in the terms", "Start date, monthly rent, due day (1 to 31) and the deposit, if any. Leave the end date empty if there is none."],
      ["Check the first bill, then tap Create lease", "The form shows the date of the first bill. The unit becomes occupied and the tenant is told."],
    ]} />
    <Shot name="lease" alt="Lease window with unit, rent, due day, start date and deposit" caption="View lease shows the terms. You can set an end date or end the lease today." />
    <Callout>To change the rent or the due day, end the lease and create a new one. When you end a lease the unit becomes available again, and unpaid months stay in Rent to collect.</Callout>
  </> },
  { id: "payments", group: "For landlords", label: "Payments", title: "Payments", lead: "Collect rent, confirm transfers and record cash.", body: <>
    <Shot name="payments" alt="Payments page with the Rent to collect list" />
    <h3>Rent to collect</h3>
    <p>This list is worked out from your leases. It shows every unpaid month and each tenant's next bill.</p>
    <Table head={["Label", "Meaning"]} rows={[
      [<Badge color="red">Overdue</Badge>, "The due date has passed"],
      [<Badge color="amber">To confirm</Badge>, "The tenant logged a payment. Open it below and check it."],
      [<Badge color="blue">Partial</Badge>, "Part of the rent is paid and the new deadline has not passed"],
      [<Badge>Not due yet</Badge>, "The next upcoming bill"],
    ]} />
    <p><strong>Record cash</strong> fills in the payment for that bill. <strong>Send reminder</strong> puts a reminder in the tenant's notifications.</p>
    <h3>Confirm an online payment</h3>
    <Flow items={[["Pending", "The tenant logged a transfer"], ["You check it", "Look for the money in your own account"], ["Mark Paid", "The tenant is told"], ["Receipt", "The tenant can download it"]]} />
    <Shot name="payment-details" alt="Payment window with details and the buttons Mark Paid, Partial and Send Email" />
    <Callout type="warn"><strong>Check your GCash or bank app before you tap Mark Paid.</strong> A screenshot can be edited, and RentFlow cannot see your bank account.</Callout>
    <h3>Partial payments</h3>
    <Steps items={[
      ["Open the payment and tap Partial / Extension", "Enter the total rent, how much was paid and how many extra days you give."],
      ["The tenant sees the balance and the deadline", "They can pay it from their Pay Rent page, or you can record it as cash."],
      ["The month closes by itself", "Once the balance is fully paid, the original payment changes to paid. Each payment has its own receipt."],
    ]} />
    <p>On a partial payment, <strong>Mark Paid</strong> means that you received the rest in cash. RentFlow asks you first, then records that cash payment.</p>
    <h3>Email a receipt</h3>
    <p><strong>Send Email to Tenant</strong> sends the payment's details to the tenant's address. The sender's name is your business name, and replies go to your contact email. Both come from Business Details in Settings.</p>
    <Table head={["Payment status", "Meaning"]} rows={[
      [<Badge color="green">Paid or Confirmed</Badge>, "You accepted the money"],
      [<Badge color="amber">Pending</Badge>, "Waiting for you to check"],
      [<Badge color="blue">Partial</Badge>, "Part of the rent is still owed"],
      [<Badge color="red">Overdue</Badge>, "You marked it as not received or late"],
    ]} />
  </> },
  { id: "maintenance", group: "For landlords", label: "Maintenance", title: "Maintenance requests", lead: "Follow repairs from report to finish.", body: <>
    <Shot name="maintenance" alt="Repair requests with status and reply fields" />
    <p>Search the list or filter it by status. On each request you can:</p>
    <ul>
      <li>change the status: Open, In Progress or Resolved</li>
      <li>write a reply, such as when the plumber will come</li>
      <li>open the tenant's photo in full size</li>
    </ul>
    <p>Tap <strong>Save Changes</strong>. The tenant is told when the status or your reply changed.</p>
  </> },
  { id: "announcements", group: "For landlords", label: "Announcements", title: "Announcements", lead: "Tell every tenant at once.", body: <>
    <Shot name="announcements" alt="Announcement form and the posted announcements" />
    <p>Write a title and message, choose General, Maintenance, Payment or Urgent, then post. It appears on every tenant's dashboard, and approved tenants get a notification.</p>
    <p>It is posted right away; there are no drafts. Deleting one takes it off the dashboards.</p>
  </> },
  { id: "messages", group: "For landlords", label: "Messages", title: "Messages", lead: "A private chat with each tenant.", body: <>
    <Shot name="messages" alt="Chat between the landlord and a tenant" />
    <p>Pick a tenant on the left and type your reply. Press Enter to send, or Shift and Enter for a new line. A message can have up to 2,000 characters.</p>
    <p>The red number in the menu counts the messages you have not read.</p>
  </> },
  { id: "settings", group: "For landlords", label: "Settings", title: "Settings", lead: "Your details, payment accounts and preferences.", body: <>
    <h3>Business Details</h3>
    <Shot name="settings" alt="Business Details form in Settings" />
    <p>Fill in your business name, contact email, phone and address. Tenants see them on their receipts, payment emails and dashboard. You can change or clear them at any time; a blank field is hidden.</p>
    <h3>Payment Accounts</h3>
    <Shot name="settings-accounts" alt="Payment Accounts form for GCash, Maya and banks" />
    <p>Tenants pay into the accounts you enter here: GCash, Maya, BDO, BPI, Metrobank, UnionBank and PNB. Each one needs both a number and a name. Leave a method blank to hide it.</p>
    <Callout type="warn"><strong>Check every digit.</strong> Tenants send real money to these numbers.</Callout>
    <h3>Maintenance Mode</h3>
    <p>Tenants see an Under Maintenance page with your message instead of the app. You keep full access. Turn on the switch and tap <strong>Save Maintenance Settings</strong>.</p>
    <h3>Preferences</h3>
    <ul>
      <li><strong>Currency</strong> changes the sign on every amount for you and your tenants: peso, US dollar or euro. The amounts are not converted, and notifications that were already sent keep their old sign.</li>
      <li><strong>Notifications</strong> turns your pop-up alerts on or off. The bell still keeps your list until you tap <strong>Delete all</strong> in it. That only deletes your own notifications and cannot be undone.</li>
    </ul>
    <h3>Your own name</h3>
    <p>The name at the top of each page is the person who is signed in. It is separate from your business name. Open <strong>Profile</strong> and tap <strong>Edit Profile</strong> to change it. Profile also shows your Business Details.</p>
  </> },

  // ── Tenants ────────────────────────────────────────────────────────────
  { id: "tenant-dashboard", group: "For tenants", label: "Your dashboard", title: "Your dashboard", lead: "Your unit, next due date and latest news.", body: <>
    <Shot name="tenant-dashboard" alt="Tenant dashboard with unit, next due date, payments and lease" />
    <ul>
      <li>A notice appears when rent is due within 7 days, is overdue, or when a payment is waiting for your landlord.</li>
      <li><strong>Lease Details</strong> shows your rent, due day, dates and deposit.</li>
      <li><strong>Your Landlord</strong> shows how to reach them, if they filled in their details.</li>
      <li>Your latest payments, repair requests and announcements are here too.</li>
    </ul>
    <p>No unit yet? Your landlord still has to add your lease.</p>
  </> },
  { id: "pay-rent", group: "For tenants", label: "Pay rent", title: "Pay rent", lead: "Send the money first, then log your transfer.", body: <>
    <Shot name="pay-rent" alt="Pay Rent page with payment methods and the landlord's account" />
    <Steps items={[
      ["Choose how you pay", "You only see the methods your landlord accepts."],
      ["Check the account number and name", "Copy them into your GCash, Maya or bank app and send the money there. Then tick the box to say that you checked them."],
      ["Fill in the month and amount", "Tap Pay this next to a bill to fill in both."],
      ["Add the reference number and a screenshot", "Both are optional, but they help your landlord find the payment. You can use a photo, or a PDF of up to 690 KB. Large photos are made smaller for you."],
      ["Tap Submit Payment", "It shows as Pending until your landlord confirms it. You get a notification then."],
    ]} />
    <div className="shots">
      <Shot phone name="tenant-dashboard-phone" alt="Tenant dashboard on a phone" />
      <Shot phone name="pay-rent-phone" alt="Pay Rent on a phone" />
    </div>
    <Callout type="warn">Submitting the form does not send any money. If the account details change while you have the page open, check them again before you pay.</Callout>
    <h3>Partial payments</h3>
    <p>If your landlord accepts part of the rent, you see the balance and its deadline. Tap <strong>Pay Remaining Balance</strong> to pay the rest. You can pay it in several parts, but not more than what is left.</p>
    <h3>Receipts</h3>
    <p>Each accepted payment has a <strong>Receipt</strong> button in Payment History. It downloads a PDF with the amount, month, method, reference number, any balance left and your landlord's details.</p>
  </> },
  { id: "tenant-maintenance", group: "For tenants", label: "Report a problem", title: "Report a problem", lead: "Ask for a repair and follow it.", body: <>
    <Shot name="tenant-maintenance" alt="Form for a new repair request next to earlier requests" />
    <p>Give it a title and describe the problem. You can also set the category (Plumbing, Electrical, Appliance, Structural, Pest Control or Other), the priority, and add a photo of up to 690 KB.</p>
    <p>Your landlord's replies and the status show on the same page. For anything dangerous, call your landlord or the emergency services instead.</p>
  </> },
  { id: "tenant-messages", group: "For tenants", label: "Messages", title: "Messages", lead: "A private chat with your landlord.", body: <>
    <Shot name="tenant-messages" alt="Tenant's chat with the landlord" />
    <p>Press Enter to send, or Shift and Enter for a new line. Other tenants cannot see your messages.</p>
  </> },
  { id: "tenant-profile", group: "For tenants", label: "Profile and settings", title: "Profile and settings", body: <>
    <Shot name="tenant-profile" alt="Tenant profile with personal information and password form" />
    <p><strong>Profile:</strong> your name, phone, emergency contact and ID. Only you and your landlord can see them. You can change your password here too; you need your current one.</p>
    <p><strong>Settings:</strong> your theme, and whether pop-up alerts appear. This only changes your own account.</p>
  </> },

  // ── Developers ─────────────────────────────────────────────────────────
  { id: "architecture", group: "For developers", label: "How it is built", title: "How it is built", body: <>
    <Table head={["Part", "Technology", "Used for"]} rows={[
      ["App", "React 19, Vite 8, React Router 7", "All screens"],
      ["Accounts", "Firebase Authentication", "Email and password sign-in"],
      ["Database", "Cloud Firestore", "All data, with live updates. Payment proofs and repair photos are stored here too."],
      ["Emails", "Vercel function with Nodemailer", "Sends confirm, reset and payment emails through Gmail"],
      ["Charts", "Recharts", "Dashboard"],
      ["Receipts", "jsPDF", "PDF made in the tenant's browser"],
      ["Styles", "Plain CSS with theme variables", "Both themes, in src/styles/theme.css"],
    ]} />
    <p>Firebase Storage is not needed.</p>
    <h3>Pages</h3>
    <Code>{`/login            sign in, sign up, forgot password
/auth/action      links from the emails (confirm, reset)

Admin             /  /properties  /tenants  /payments  /maintenance
                  /announcements  /messages  /settings  /profile

Tenant            /tenant  /tenant/pay-rent  /tenant/maintenance
                  /tenant/messages  /tenant/profile  /tenant/settings`}</Code>
    <h3>Folders</h3>
    <Code>{`api/              send-email.js (server function) and its helpers
firestore.rules   database security rules
src/
  components/     shared parts: Logo, Modal, LeaseModal, RentDue, …
  context/        sign-in, settings, theme, notifications, maintenance mode
  features/       the admin dashboard
  hooks/          live lists: usePayments, useProperties, useLeases, useTenants
  layout/         sidebar, top bar and phone menu
  pages/          admin pages, and tenant/ for tenant pages
  services/       everything that writes to the database
  styles/         theme colours and page styles
  utils/          bills, payments, money, passwords, dates`}</Code>
  </> },
  { id: "firebase", group: "For developers", label: "Firebase setup", title: "Firebase setup", body: <>
    <p>Use a separate Firebase project for each landlord, so that their data is never mixed.</p>
    <Steps items={[
      ["Create a project", "At console.firebase.google.com."],
      ["Turn on sign-in", "Authentication, Sign-in method, Email/Password."],
      ["Create the database", "Firestore Database, Create database, production mode."],
      ["Publish the rules", <>Copy everything from <code>firestore.rules</code> in the project into Firestore Database, Rules, then tap Publish.</>],
      ["Register a web app", "Project settings, Your apps, Web. Copy the config values into the environment variables."],
      ["Create the admin account", <>
        <p>Authentication, Users, Add user. Copy the new user's UID. Then add these two documents in Firestore:</p>
        <Code>{`users/{that UID}
  email:        "landlord@example.com"
  displayName:  "Landlord's name"
  role:         "admin"

appSettings/maintenanceMode
  adminUid:     "{that UID}"
  enabled:      false`}</Code>
      </>],
      ["Create the indexes", <>
        <p>Firestore Database, Indexes, Composite. Without them, some lists stay empty.</p>
        <Table head={["Collection", "Fields"]} rows={[
          [<code>payments</code>, "tenantId ascending, createdAt descending"],
          [<code>maintenanceRequests</code>, "tenantId ascending, createdAt descending"],
          [<code>notifications</code>, "userId ascending, createdAt descending"],
        ]} />
      </>],
    ]} />
    <Callout type="warn"><strong>Do not skip <code>adminUid</code>.</strong> It tells the app who the landlord is. Without it, the landlord gets no notifications about new sign-ups, payments and repair requests.</Callout>
  </> },
  { id: "rules", group: "For developers", label: "Security rules", title: "Security rules", body: <>
    <p>The rules decide who can read and change what, whatever happens in the browser. Always use the <code>firestore.rules</code> file that comes with your version of the app, and publish it again after an update that changes it.</p>
    <Table head={["Data", "Tenant", "Admin"]} rows={[
      ["Accounts", "Their own profile. Cannot change role, approval or email.", "Reads all, approves and blocks"],
      ["Units", "Reads their own unit", "Full access"],
      ["Leases", "Reads their own", "Full access"],
      ["Payments", "Reads their own, adds pending ones for themselves", "Full access"],
      ["Repair requests", "Reads and adds their own", "Full access"],
      ["Messages", "Their own chat", "All chats"],
      ["Announcements and settings", "Reads, once approved", "Full access"],
    ]} />
    <p>New accounts always start as a tenant who is waiting for approval. They cannot be approved until Firebase says that their email is confirmed.</p>
    <Callout type="warn"><strong>Older versions of this page showed example rules that are not safe.</strong> If you copied rules from here before, replace them with the app's own <code>firestore.rules</code>.</Callout>
  </> },
  { id: "environment", group: "For developers", label: "Settings and secrets", title: "Settings and secrets", body: <>
    <p>For your own computer, copy <code>.env.example</code> to <code>.env</code> and fill in the Firebase values. On Vercel, add all of these under Settings, Environment Variables, then deploy again.</p>
    <Table head={["Name", "Value"]} rows={[
      [<code>VITE_FIREBASE_API_KEY</code>, "From the Firebase web app config"],
      [<code>VITE_FIREBASE_AUTH_DOMAIN</code>, "Same"],
      [<code>VITE_FIREBASE_PROJECT_ID</code>, "Same"],
      [<code>VITE_FIREBASE_STORAGE_BUCKET</code>, "Same"],
      [<code>VITE_FIREBASE_MESSAGING_SENDER_ID</code>, "Same"],
      [<code>VITE_FIREBASE_APP_ID</code>, "Same"],
      [<code>FIREBASE_SERVICE_ACCOUNT</code>, "Secret. The whole JSON key from Project settings, Service accounts"],
      [<code>GMAIL_USER</code>, "The Gmail address that sends RentFlow's emails"],
      [<code>GMAIL_APP_PASSWORD</code>, "Secret. A Google app password, not the normal password"],
      [<code>SITE_URL</code>, "The address of your site. Optional on Vercel."],
    ]} />
    <Callout type="warn"><strong>Never put the last four in the code, and never add <code>VITE_</code> in front of them.</strong> That would publish them on the website. The service account key opens the whole database: keep it only in Vercel and delete the downloaded file.</Callout>
  </> },
  { id: "emails", group: "For developers", label: "Emails", title: "Emails", body: <>
    <p>RentFlow sends its own emails through one Gmail account. Landlords do not connect their Gmail; they only fill in Business Details.</p>
    <Table head={["Email", "Sent when"]} rows={[
      ["Confirm your email", "Someone signs up or asks for a new link"],
      ["Reset your password", "Someone uses Forgot password"],
      ["Payment receipt or update", "The landlord taps Send Email to Tenant"],
    ]} />
    <h3>Set up Gmail</h3>
    <Steps items={[
      ["Turn on 2-Step Verification", "In the Google account that will send the emails."],
      ["Create an app password", "At myaccount.google.com/apppasswords. Google shows it only once."],
      ["Add it to Vercel", <>Set <code>GMAIL_USER</code> and <code>GMAIL_APP_PASSWORD</code>, then deploy again.</>],
    ]} />
    <p>To use another Gmail account later, change both values and deploy again. Nothing in the app has to change.</p>
    <Table head={["Limit", "Amount"]} rows={[
      ["All emails", "300 in 24 hours"],
      ["Confirm or reset, per address", "5 an hour"],
      ["Payment email, per payment", "5 an hour"],
      ["The same email again", "After 20 seconds"],
    ]} />
    <Callout>If Gmail is not set up, confirm and reset emails still arrive in Firebase's standard look. Payment emails need Gmail. On your own computer, <code>npm run dev</code> does not run the email function, so the same applies there.</Callout>
  </> },
  { id: "database", group: "For developers", label: "Database", title: "Database", lead: "The Firestore collections and their main fields.", body: <>
    {[
      ["users/{uid}", `email, displayName, role ("admin" | "tenant"),
status ("pending" | "approved" | "blocked"), emailVerified, createdAt,
theme, notificationsEnabled
tenant:  phone, emergencyContact, emergencyPhone, idType, idNumber`],
      ["properties/{id}", `name, address, price, rentDueDay, bedrooms, bathrooms, description,
status ("available" | "occupied" | "maintenance"),
tenant, tenantId, tenantEmail, leaseId`],
      ["leases/{id}", `tenantId, tenantName, tenantEmail, propertyId, propertyName,
startDate, endDate, monthlyRent, dueDay, deposit,
status ("active" | "ended"), createdAt`],
      ["payments/{id}", `one document for each amount of money received

tenantId, tenantEmail, amount, month ("2026-12"), paymentMethod,
referenceNo, proofUrl, source ("tenant" | "cash"), createdAt,
status ("pending" | "paid" | "confirmed" | "partial" | "overdue")
amountReceived, balanceAfter              what the admin accepted
rentTotal, amountPaid, remainingBalance,
extensionDays, extensionDeadline          partial payments
balanceFor                                id of the payment it pays off`],
      ["maintenanceRequests/{id}", `tenantId, tenantEmail, title, description, category, priority,
status ("open" | "in_progress" | "resolved"), photo, adminNote,
createdAt, updatedAt`],
      ["announcements/{id}", `title, message, type ("general" | "maintenance" | "payment" | "urgent"),
createdAt`],
      ["conversations/{tenant uid}", `tenantId, tenantEmail, lastMessage, lastSenderRole, lastAt,
unreadAdmin, unreadTenant
messages/{id}: senderId, senderRole, text, createdAt`],
      ["notifications/{id}", "userId (who gets it), message, type, route, entityId, read, createdAt"],
      ["settings/global", `currency, notificationsEnabled,
business { name, email, phone, address },
paymentAccounts { gcash, maya, bdo, bpi, metrobank, unionbank, pnb }`],
      ["appSettings/maintenanceMode", "enabled, message, eta, enabledAt, adminUid"],
      ["emailLimits/{id}", "Counts sent emails. Only the server function uses it."],
    ].map(([name, fields]) => <div key={name}><h3>{name}</h3><Code>{fields}</Code></div>)}
    <Callout>Monthly bills are not stored. <code>src/utils/bills.js</code> works them out from the leases and payments, so a month can never be billed twice.</Callout>
  </> },
];
