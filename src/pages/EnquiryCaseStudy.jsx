import Footer from '../components/Footer.jsx'
import Header from '../components/Header.jsx'
import { enquiryBreaks, enquiryMetrics, enquiryStack } from '../data/enquiry.js'

const mediaRoot = '/projects/enquiry-followup'
const youtubeUrl = 'https://youtu.be/wHOxJYKaofU'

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

const workflow = [
  ['Customer enquires', 'A short Google Form: name, email, optional WhatsApp number, service and message. It states how the details will be used.'],
  ['Instant automatic reply', 'Within seconds the customer gets an email, and a WhatsApp message if they gave a number. The owner gets an email with the enquiry.'],
  ['One record', 'Every enquiry lands in one Google Sheet. Auto-reply shows what was sent automatically; Owner follow-up shows whether the owner has replied personally.'],
  ['Daily list', 'Each morning the owner gets one email listing everyone still waiting for a personal reply, overdue first. Setting Owner follow-up to Contacted removes them from the list.'],
]

const limits = [
  'A demonstration with invented customers. It has not yet been used by a real business.',
  'WhatsApp uses a provider\'s test number. A live version needs the business\'s own WhatsApp number and an approved message template.',
  '"Sent" means sent, not delivered or read. A mistyped but valid-looking email address can still bounce later.',
  'The watchdog was tested with Make switched off. An expired sign-in was not tested; I expect the watchdog to catch it because no reply is recorded, but that is unproven.',
  'The owner should not sort the Sheet or type rows in among the form entries: Make writes results back by row number.',
  'On Make\'s Free plan, each enquiry uses about 6 credits, so roughly 150 enquiries a month fit within 1,000 credits.',
]

function EnquiryCaseStudy() {
  return (
    <>
      <a className="skip-link" href="#case-main">Skip to case study</a>
      <Header homePrefix="/" />
      <main id="case-main" className="case-study case-study--enquiry">
        <section className="case-hero enquiry-hero" aria-labelledby="case-title">
          <div className="container case-hero__grid">
            <div>
              <a className="back-link" href="/#projects">← Back to all projects</a>
              <p className="eyebrow">No-code automation project</p>
              <h1 id="case-title">Enquiry Follow-up System</h1>
              <p className="case-hero__lead">An enquiry workflow for a small business: every customer gets an automatic reply within seconds, and the owner always knows who is still waiting for a personal reply. I built it, then tried to break it.</p>
              <div className="hero-actions"><a className="button button--primary" href="#video">Watch the 90-second walkthrough</a></div>
            </div>
            <aside className="case-status" aria-label="Project status">
              <span>Project status</span><strong>Built and tested as a demo</strong>
              <p>Finished 21 December 2026 with invented customers. Not yet used by a real business.</p>
              <dl><div><dt>Automation</dt><dd>Make · instant webhook trigger</dd></div><div><dt>Record and capture</dt><dd>Google Forms · Google Sheets · Apps Script</dd></div><div><dt>Messages</dt><dd>Gmail · WhatsApp API (test number)</dd></div></dl>
            </aside>
          </div>
        </section>

        <CaseSection id="snapshot" eyebrow="Project snapshot" title="Measured in testing, not estimated">
          <div className="metric-grid">{enquiryMetrics.map(([value, label]) => <article key={label}><strong>{value}</strong><span>{label}</span></article>)}</div>
        </CaseSection>

        <CaseSection id="challenge" eyebrow="Challenge" title="An automatic reply is not a real reply" tinted>
          <div className="case-copy-grid"><p>Small businesses lose customers when enquiries sit unanswered. Auto-replies help, but they create a new risk: the customer has heard something, so nobody notices that no person has replied yet.</p><p>The goal was not just a fast acknowledgement. It was that the owner always knows which enquiries still need a personal reply, and is told if the automation itself stops working.</p></div>
        </CaseSection>

        <CaseSection id="workflow" eyebrow="How it works" title="Four steps from enquiry to personal reply">
          <div className="case-card-grid">{workflow.map(([title, text]) => <article className="case-card" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
        </CaseSection>

        <CaseSection id="video" eyebrow="Walkthrough" title="Ninety seconds: six problems, each fix and its proof" tinted>
          <div className="video-frame enquiry-video">
            <video controls preload="metadata" playsInline>
              <source src={`${mediaRoot}/video/enquiry-followup-demo.mp4`} type="video/mp4" />
              Your browser cannot play this video. <a href={youtubeUrl}>Watch it on YouTube</a>.
            </video>
          </div>
          <p className="enquiry-video-note">Silent, with captions. An earlier 2-minute version is on <a href={youtubeUrl} target="_blank" rel="noreferrer">YouTube</a>. Phone numbers are masked throughout.</p>
        </CaseSection>

        <CaseSection id="breaks" eyebrow="What broke and how I fixed it" title="I tried to break it six ways" introduction="Building the main flow was quick. The real work was finding how it fails and proving each fix. Each problem below was found in review or by a deliberate test, fixed, and tested again.">
          <div className="enquiry-breaks">{enquiryBreaks.map((item) => (
            <article className="enquiry-break" key={item.title}>
              <div>
                <h3>{item.title}</h3>
                <dl><div><dt>Found</dt><dd>{item.found}</dd></div><div><dt>Fix</dt><dd>{item.fix}</dd></div><div><dt>Proof</dt><dd>{item.proof}</dd></div></dl>
              </div>
              <figure>
                <a href={`${mediaRoot}/images/${item.image}`} target="_blank" rel="noreferrer" aria-label={`Open full size: ${item.alt}`}><img src={`${mediaRoot}/images/${item.image}`} alt={item.alt} loading="lazy" /></a>
                {item.image2 && <a href={`${mediaRoot}/images/${item.image2}`} target="_blank" rel="noreferrer" aria-label={`Open full size: ${item.alt2}`}><img src={`${mediaRoot}/images/${item.image2}`} alt={item.alt2} loading="lazy" /></a>}
                <figcaption>{item.caption}</figcaption>
              </figure>
            </article>
          ))}</div>
        </CaseSection>

        <CaseSection id="stack" eyebrow="Technical stack" title="Make, Google Workspace and the WhatsApp API" tinted>
          <div className="case-card-grid case-card-grid--three">{enquiryStack.map(([title, text]) => <article className="case-card case-card--stack" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
        </CaseSection>

        <CaseSection id="limits" eyebrow="Honest limits" title="What it does not do yet">
          <ul className="limitations-list">{limits.map((item) => <li key={item}>{item}</li>)}</ul>
        </CaseSection>

        <CaseSection id="development" eyebrow="Development approach" title="Built module by module, tested by me" tinted>
          <div className="case-long-copy"><p>I built the scenario module by module in Make, with Claude as a guide. I designed the tests, ran every one and checked every result. Claude also made two repetitive edits that I approved, and one of its suggestions (date sorting) was the bug my test caught in problem 6.</p></div>
        </CaseSection>

        <section className="case-actions" aria-labelledby="next-heading"><div className="container case-actions__inner"><div><p className="eyebrow">Explore further</p><h2 id="next-heading">Watch the walkthrough or return to the portfolio</h2></div><div className="hero-actions"><a className="button button--primary" href={youtubeUrl} target="_blank" rel="noreferrer">Watch the longer version on YouTube</a><a className="button button--secondary" href="/#projects">Back to all projects</a></div></div></section>
      </main>
      <Footer />
    </>
  )
}

export default EnquiryCaseStudy
