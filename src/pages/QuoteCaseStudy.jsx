import Footer from '../components/Footer.jsx'
import Header from '../components/Header.jsx'
import { quoteFindings, quoteJourney, quoteLimits, quoteMetrics, quoteTested } from '../data/quote.js'

const mediaRoot = '/projects/whatsapp-quote'
const image = (name) => `${mediaRoot}/images/${name}`

function CaseSection({ id, eyebrow, title, introduction, children, tinted = false }) {
  return (
    <section className={`case-section${tinted ? ' case-section--tinted' : ''}`} id={id} aria-labelledby={`${id}-heading`}>
      <div className="container">
        <div className="case-heading">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={`${id}-heading`}>{title}</h2>
          {introduction && <p>{introduction}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}

function Screen({ file, alt, caption }) {
  return (
    <figure>
      <a href={image(file)} target="_blank" rel="noreferrer" aria-label={`Open full size: ${alt}`}><img src={image(file)} alt={alt} loading="lazy" /></a>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

const phones = [
  ['phone-alert.jpg', 'Telegram alert listing three jobs: toilet bowls at $140 each, mirror and kitchen tap still need a price', 'His phone: an alert with her words and the list.'],
  ['phone-stopped.jpg', 'Owner page with the warning: 1 item still needs an answer, mirror', 'His phone: he forgot the mirror, so the page stops him.'],
  ['phone-quote.jpg', 'WhatsApp quote with three prices and a total of $390', 'Her phone: every item has a price.'],
  ['phone-agreed.jpg', 'Telegram alert: she agreed, total $390, contact her to fix a date', 'His phone: she agreed.'],
]

const whoClass = { AI: ' quote-who--ai', Owner: ' tuition-who--person', Code: '' }

function QuoteCaseStudy() {
  return (
    <>
      <a className="skip-link" href="#case-main">Skip to case study</a>
      <Header homePrefix="/" />
      <main id="case-main" className="case-study case-study--quote">
        <section className="case-hero quote-hero" aria-labelledby="case-title">
          <div className="container case-hero__grid">
            <div>
              <a className="back-link" href="/#projects">← Back to all projects</a>
              <p className="eyebrow">AI and automation project</p>
              <h1 id="case-title">From WhatsApp message to agreed job</h1>
              <p className="case-hero__lead">A quote assistant for a handyman. A customer asks in her own words. AI lists the jobs, the handyman prices them on his phone, and nothing goes out until every item has an answer.</p>
              <div className="hero-actions"><a className="button button--primary" href="#video">Watch it work</a></div>
            </div>
            <aside className="case-status" aria-label="Project status">
              <span>Project status</span><strong>Built and tested as a demo</strong>
              <p>December 2026, with an invented business and made-up customers. Not used by a real business yet.</p>
              <dl><div><dt>Automation</dt><dd>n8n: four workflows, plus one for setup</dd></div><div><dt>AI</dt><dd>Google Gemini, only for reading messages</dd></div><div><dt>Owner&apos;s page</dt><dd>React</dd></div><div><dt>Messages and records</dt><dd>WhatsApp, Telegram, Google Sheets</dd></div></dl>
            </aside>
          </div>
        </section>

        <CaseSection id="problem" eyebrow="The problem" title="She asks about three jobs. He answers one.">
          <div className="case-copy-grid"><p>A handyman is out on a job when a customer messages with a list. He replies when he can, often with one short line: &quot;$280 for the toilets.&quot; She thinks the price covers everything. He meant only part of it. They find out on the day.</p><p>I read about a dispute in Singapore that started this way, from a price discussed over WhatsApp. It&apos;s one case, and the two sides disagree about it. But I recognised it as a customer, so I built around that moment: before a quote goes out, every item she asked about needs an answer.</p></div>
        </CaseSection>

        <CaseSection id="video" eyebrow="See it work" title="See both sides: the customer and the handyman" introduction="The labels show whose phone you are looking at. Filmed on a real phone. Silent, with captions. Waiting time is cut." tinted>
          <div className="tuition-videos">
            <div><h3>From message to agreed job</h3><video controls preload="metadata" playsInline poster={image('message-to-job-poster.jpg')}><source src={`${mediaRoot}/video/message-to-job.mp4`} type="video/mp4" />Your browser cannot play this video.</video><p>He forgets the mirror, and the page stops him.</p></div>
            <div><h3>What if she adds a job?</h3><video controls preload="metadata" playsInline poster={image('new-message-poster.jpg')}><source src={`${mediaRoot}/video/new-message.mp4`} type="video/mp4" />Your browser cannot play this video.</video><p>The old quote isn&apos;t sent, and his prices are kept.</p></div>
          </div>
        </CaseSection>

        <CaseSection id="journey" eyebrow="How it works" title="AI reads, code checks, a person decides" introduction="Customers write in ways nobody can predict, so AI does the reading. Anything that must be exact is done by code. Every price and every quote is the owner's decision.">
          <ol className="tuition-journey">{quoteJourney.map(([step, detail, who]) => (
            <li key={step}><strong>{step}</strong><span>{detail}</span><span className={`tuition-who${whoClass[who]}`}>{who}</span></li>
          ))}</ol>
          <div className="tuition-phones">{phones.map(([file, alt, caption]) => <figure key={file}><img src={image(file)} alt={alt} loading="lazy" /><figcaption>{caption}</figcaption></figure>)}</div>
        </CaseSection>

        <CaseSection id="results" eyebrow="In testing" title="What I saw" tinted>
          <div className="metric-grid">{quoteMetrics.map(([value, label]) => <article key={label}><strong>{value}</strong><span>{label}</span></article>)}</div>
        </CaseSection>

        <CaseSection id="found" eyebrow="What testing changed" title="Three things that weren't obvious at the start">
          <div className="case-card-grid case-card-grid--three">{quoteFindings.map(({ title, text }) => <article className="case-card" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
        </CaseSection>

        <CaseSection id="screens" eyebrow="Behind the scenes" title="What runs underneath, in n8n" tinted>
          <div className="tuition-screens">
            <Screen file="01-read-message-workflow.png" alt="n8n workflow that reads a WhatsApp message, lists the jobs with AI, checks prices and alerts the owner" caption="Reading her message. Green shows the path taken in the video. The grey path at the bottom is used when she simply replies OK, so AI isn't needed." />
            <Screen file="02-approve-workflow.png" alt="n8n workflow that checks the owner's answers, saves the quote and sends it on WhatsApp" caption="Sending the quote. It checks the latest messages and every answer again before anything is saved or sent." />
          </div>
        </CaseSection>

        <CaseSection id="tested" eyebrow="Tested" title="What I tried, and saw working">
          <ul className="tuition-list">{quoteTested.map((item) => <li key={item}>{item}</li>)}</ul>
        </CaseSection>

        <CaseSection id="limits" eyebrow="Honest limits" title="What it doesn't do yet" tinted>
          <ul className="limitations-list">{quoteLimits.map((item) => <li key={item}>{item}</li>)}</ul>
        </CaseSection>

        <CaseSection id="development" eyebrow="How I built it" title="Planned around the customer and the owner">
          <div className="case-long-copy"><p>I mapped both sides of the conversation first, then built the workflows step by step in n8n and tested them on my own phone. I used Claude as a guide. It wrote the owner&apos;s page and the code inside the workflows, and I decided how each should behave and tested it as the customer and as the owner.</p><p>I built it for a handyman, with a price list and wording that are easy to change. It&apos;s designed to be adapted to other trades, such as aircon servicing, but I haven&apos;t tested that yet.</p></div>
        </CaseSection>

        <section className="case-actions" aria-labelledby="next-heading"><div className="container case-actions__inner"><div><p className="eyebrow">Explore further</p><h2 id="next-heading">See another customer journey, from first message to first class</h2></div><div className="hero-actions"><a className="button button--primary" href="/projects/tuition-centre/">Tuition Centre System</a><a className="button button--secondary" href="/#projects">Back to all projects</a></div></div></section>
      </main>
      <Footer />
    </>
  )
}

export default QuoteCaseStudy
