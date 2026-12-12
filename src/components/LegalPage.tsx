import { HiOutlineArrowLeft as ArrowLeft } from "react-icons/hi2";

type Props = { page: "terms" | "privacy" };

const updated = "12 December 2026";

export default function LegalPage({ page }: Props) {
  const privacy = page === "privacy";
  return <main className="legal-page">
    <header className="legal-header">
      <a className="legal-brand" href="/">dev<span>lens</span></a>
      <a className="legal-back" href="/"><ArrowLeft size={15}/> Back to DevLens</a>
    </header>
    <article className="legal-content">
      <span className="legal-kicker">DEVLENS · {privacy ? "YOUR DATA" : "SERVICE TERMS"}</span>
      <h1>{privacy ? "Privacy policy" : "Terms of service"}</h1>
      <p className="legal-updated">Last updated: {updated}</p>
      {privacy ? <>
        <p>DevLens is an API development workspace. This policy explains what information the service handles, why it is used, and the choices available to you.</p>
        <h2>1. Information we handle</h2>
        <ul>
          <li><b>Account information:</b> your email address and authentication identifiers, managed through Supabase Auth.</li>
          <li><b>Workspace content:</b> collections, saved request definitions, and environment names and variables you choose to save.</li>
          <li><b>Request history:</b> request method, redacted URL, response status, duration, and timestamp. DevLens history does not store request or response bodies or credential headers.</li>
          <li><b>Guest data:</b> guest collections and environments are stored in your browser until you choose to import them into an account.</li>
          <li><b>Technical data:</b> information required to operate, secure, rate-limit, and troubleshoot the application and request gateway.</li>
        </ul>
        <h2>2. API requests and third parties</h2>
        <p>When you send a request, DevLens forwards the request to the destination API through its request infrastructure. The destination receives the information in your request, including any credentials or data you deliberately send. The destination's own privacy terms apply. Do not send information to an API unless you are authorised to do so.</p>
        <p>DevLens uses Supabase for authentication and database services, Cloudflare for application hosting and edge routing, and Vercel for secure outbound request processing.</p>
        <h2>3. Collection sharing</h2>
        <p>Collections are private by default. If you publish a collection, DevLens creates a sanitised, read-only snapshot accessible to anyone with its public link. Review the snapshot before sharing. You can unpublish a collection from the workspace.</p>
        <h2>4. How information is used</h2>
        <p>Information is used to provide your workspace, synchronise saved content, process API requests, enable collection sharing, protect the service from abuse, and diagnose operational problems. DevLens does not use your saved workspace content to publish it without your action.</p>
        <h2>5. Storage and retention</h2>
        <p>Account workspace data is stored in the DevLens Supabase project. Guest data remains in your browser. Request history is limited to metadata described above. You are responsible for exporting information you want to keep before deleting your account or clearing browser data. Backups and infrastructure logs might persist for a limited period under the relevant provider's retention practices.</p>
        <h2>6. Your choices</h2>
        <ul>
          <li>Keep collections private or unpublish shared collections.</li>
          <li>Clear request history from your workspace.</li>
          <li>Sign out and manage local browser data through your browser settings.</li>
          <li>Contact the project through the <a href="https://github.com/theemeraldesign/devlens/issues" target="_blank" rel="noreferrer">GitHub issue tracker</a> for privacy questions or data requests.</li>
        </ul>
        <h2>7. Security</h2>
        <p>DevLens uses access controls, database row-level security, request validation, rate limits, and outbound network safeguards. No internet service or transmission method is completely secure, so avoid storing or sending secrets you do not need.</p>
        <h2>8. Changes</h2>
        <p>This policy may be updated as DevLens changes. The date above identifies the latest revision. Material changes will be reflected on this page.</p>
      </> : <>
        <p>These terms govern your access to and use of DevLens, an API development workspace. By using DevLens, you agree to these terms. If you do not agree, do not use the service.</p>
        <h2>1. Using the service</h2>
        <p>You must use DevLens lawfully and only for systems and APIs you own or are authorised to test. You are responsible for your account, saved content, requests, and activity carried out through your session.</p>
        <h2>2. Accounts and workspace data</h2>
        <p>Keep your sign-in credentials secure and provide an email address you control. You are responsible for activity under your account. Guest workspace data is stored locally in your browser. Account workspaces sync supported data to the service.</p>
        <h2>3. API requests and acceptable use</h2>
        <p>You are responsible for every request you configure and send, including its destination, method, headers, credentials, and body. Do not use DevLens to access systems without permission, disrupt services, evade security controls, distribute malware, violate privacy, or break applicable laws.</p>
        <p>DevLens applies network and request safeguards, but these controls do not make every destination safe or guarantee that an API will behave as expected. Third-party APIs may reject requests, impose limits, change, or become unavailable.</p>
        <h2>4. Collections and public sharing</h2>
        <p>Your collections are private unless you choose to publish them. Published collections are read-only snapshots available to anyone with the link. You are responsible for reviewing shared content and ensuring you have the right to disclose it. Unpublish a collection to disable its public link.</p>
        <h2>5. Your content</h2>
        <p>You retain responsibility for the content you create, save, import, or share. You grant DevLens permission to store and process that content only as needed to operate the features you use. Do not upload or share content that infringes another person's rights or contains information you are not authorised to disclose.</p>
        <h2>6. Availability and changes</h2>
        <p>DevLens is provided on an evolving basis. Features, limits, and infrastructure may change. We do not promise uninterrupted availability, compatibility with every API, or that every request will succeed. Keep independent copies of important data.</p>
        <h2>7. Third-party services</h2>
        <p>DevLens depends on third-party infrastructure and destination APIs. Their services are governed by their own terms and policies. DevLens is not responsible for third-party services, their content, or their availability.</p>
        <h2>8. Disclaimer and liability</h2>
        <p>To the extent permitted by applicable law, DevLens is provided without warranties of any kind. You use the service at your own risk. To the extent permitted by law, the project and its contributors are not liable for indirect, incidental, special, or consequential loss arising from your use of the service.</p>
        <h2>9. Suspension and termination</h2>
        <p>Access may be restricted or suspended where necessary to protect the service, its users, or third parties, or where these terms are breached. You may stop using DevLens at any time.</p>
        <h2>10. Changes to these terms</h2>
        <p>These terms may be revised as the service evolves. Continued use after an updated version is published means you accept the revised terms.</p>
        <h2>11. Contact</h2>
        <p>For questions about these terms, contact the project through the <a href="https://github.com/theemeraldesign/devlens/issues" target="_blank" rel="noreferrer">DevLens GitHub issue tracker</a>.</p>
      </>}
      <nav className="legal-switch"><a href="/terms">Terms of service</a><a href="/privacy">Privacy policy</a></nav>
    </article>
    <footer className="legal-footer">© {new Date().getFullYear()} DevLens · <a href="https://github.com/theemeraldesign/devlens">Open source project</a></footer>
  </main>;
}
