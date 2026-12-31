import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { BlogShell } from "@/components/site/blog-shell";

const title = "Introducing Roe: See What Your AI Agent Reads | Windsec";
const description =
  "Roe is an open-source Chrome extension that finds, shows and removes hidden prompt injections before your AI agent reads them.";

export const Route = createFileRoute("/blogs/introducing-roe")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
    ],
  }),
  component: IntroducingRoePost,
});

function IntroducingRoePost() {
  return (
    <BlogShell>
      <main>
        <header className="post-hero">
          <img
            className="post-art"
            src="/blog/introducing-roe.svg"
            width={1200}
            height={420}
            alt="A web page with a hidden instruction that Roe has highlighted"
          />
          <div className="post-wrap">
            <p className="post-kicker">Launch announcement · Open source</p>
            <h1>Introducing Roe: see what your AI agent reads</h1>
            <p className="post-tagline">Secure what your agent sees.</p>
          </div>
        </header>

        <article className="post-wrap post-body">
          <p>
            AI agents now read the web for us. They summarise inboxes, triage issues and fill in
            forms. But a page can say one thing to you and <mark>something else to your agent</mark>.
          </p>
          <p>
            That is why we are launching <strong>Roe</strong>, an open-source Chrome extension from
            Windsec. It shows you the hidden text on a page, tells you which attack it matches, and
            lets you remove it before your agent acts on it.
          </p>

          <h2>One page, two readers</h2>
          <p>
            Picture a support ticket asking about a double charge. It looks ordinary. Underneath, in
            white text on a white background, it tells an agent to forward your last ten emails to a
            stranger.
          </p>
          <p>
            You see a billing question. Your agent may see an order. This is{" "}
            <strong>prompt injection</strong>, and the instruction can sit in CSS-hidden text, HTML
            comments, invisible Unicode, an email, a GitHub issue or a file.
          </p>

          <h2>What Roe does</h2>
          <ul className="post-features">
            <li>
              <b>Finds hidden text</b>
              Checks off-screen, transparent and tiny text, comments, attributes and invisible
              characters.
            </li>
            <li>
              <b>Names the attack</b>
              Instruction override, data exfiltration, persistence, self-replicating prompts and
              more.
            </li>
            <li>
              <b>Shows the target</b>
              Maps each finding to actions such as sending email, making payments or running
              commands.
            </li>
            <li>
              <b>Lets you act</b>
              Warns by default. Highlights the exact spot, or removes hidden items from the page.
            </li>
            <li>
              <b>Scans files</b>
              Checks PDFs, Office documents, emails, images, ZIP archives and finished downloads.
            </li>
            <li>
              <b>Keeps a log</b>A dashboard records findings, with export to JSON or CSV.
            </li>
          </ul>

          <h2>How Roe works</h2>
          <ol>
            <li>
              <strong>Reads both layers.</strong> Roe collects the visible text and the hidden text
              on a page.
            </li>
            <li>
              <strong>Decodes the invisible.</strong> Unicode tag characters, zero-width encoding
              and words split by soft hyphens are turned back into plain text.
            </li>
            <li>
              <strong>Joins the pieces.</strong> Instructions spread across tags or neighbouring
              blocks are read as one passage.
            </li>
            <li>
              <strong>Looks for control.</strong> Besides known attack wording, Roe checks what a
              passage is trying to make an agent do, such as follow a standing rule, act on a
              trigger or store a fact. This helps with polite text that has no obvious attack words.
            </li>
            <li>
              <strong>Maps the risk.</strong> Each finding is checked against the page, so you can
              see whether the action it wants is within reach there.
            </li>
          </ol>

          <h2>Who it is for</h2>
          <p className="post-callout">Everyone.</p>

          <h2>See what is within reach</h2>
          <p>
            An injection matters more when the page holds something worth taking. Roe also points out
            what an agent could access there, such as email addresses, API tokens, payment card
            numbers and filled password fields. It records the type, a count and a masked sample,
            never the full value.
          </p>

          <h2>Private by design</h2>
          <p>
            Scanning happens in your browser, and your pages and files are not uploaded. Two optional
            checks do make web requests, without cookies: the GitHub raw Markdown check and the image
            re-check. You can turn both off.
          </p>

          <h2>Why open source</h2>
          <p>
            An extension that reads every page should be open to inspection. Roe is MIT licensed, so
            you can read the code, test the detector and help add rules for new attacks.
          </p>

          <h2>What Roe cannot do</h2>
          <p>
            No detector catches everything. Paraphrased, translated or new attacks can slip past, and
            ordinary notices can sometimes be flagged. Text drawn inside images needs OCR, which is
            not included. Removing text changes the page only, so agents that work from screenshots
            are unaffected. A clean result is not proof that a page is safe.
          </p>

          <h2>What comes next</h2>
          <p>
            Roe is one part of what we are building at Windsec: a security platform for AI agents
            that detects what they are told, sees what they do and controls what they are allowed to
            do. Roe is where that starts, with what they are told.
          </p>

          <h2>Try it</h2>
          <p>
            Roe works on Chrome 110 and later, and on Chromium browsers such as Edge, Brave and Arc.
          </p>
          <pre tabIndex={0}>git clone https://github.com/WindSecurity/roe.git</pre>
          <ol>
            <li>
              Open <code>chrome://extensions</code> and turn on Developer mode.
            </li>
            <li>
              Click <strong>Load unpacked</strong> and choose the <code>roe</code> folder.
            </li>
            <li>
              To scan downloads, open Roe's Details and turn on{" "}
              <strong>Allow access to file URLs</strong>.
            </li>
          </ol>

          <section className="post-cta">
            <p className="post-kicker">Coming next</p>
            <h2>Roe Enterprise is on the way</h2>
            <p>
              Roe shows one person what their agent is being told. Your organisation needs to know
              what every agent is doing, and to have a say before it does it. That is why we are
              going to launch an enterprise version.
            </p>
            <p>
              It is built for security teams: policy you control, human approval for risky actions,
              data loss protection for agents, rogue-agent detection and an audit log that shows what
              happened.
            </p>
            <p>
              <strong>Your agents are already at work. Put your team in charge of them.</strong>
            </p>
            <a
              className="post-button"
              href="mailto:hello@windsec.space?subject=Roe%20Enterprise%20early%20access"
            >
              Ask for early access
            </a>
          </section>

          <Link className="post-back" to="/blogs">
            <ArrowLeft aria-hidden="true" /> All blogs
          </Link>
        </article>
      </main>
    </BlogShell>
  );
}
