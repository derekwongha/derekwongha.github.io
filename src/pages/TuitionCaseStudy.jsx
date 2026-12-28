import Footer from '../components/Footer.jsx'
import Header from '../components/Header.jsx'
import { tuitionFindings, tuitionJourney, tuitionLimits, tuitionMetrics, tuitionTested } from '../data/tuition.js'

const mediaRoot = '/projects/tuition-centre'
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

function Screen({ file, alt, caption, className }) {
  return (
    <figure className={className}>
      <a href={image(file)} target="_blank" rel="noreferrer" aria-label={`Open full size: ${alt}`}><img src={image(file)} alt={alt} loading="lazy" /></a>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

const phones = [
  ['phone-menu.jpg', 'WhatsApp chat where a menu offers Book a trial, Fees and timetable, and Ask our staff', 'Her phone: the menu replies by itself.'],
  ['phone-booked.jpg', 'Page saying Your trial class is booked, with what to bring', 'Her phone: booked, with what to bring.'],
  ['phone-board-phone.jpg', 'Phone app showing Mei Ling, Primary 4, in the Trial attended stage', 'The centre\'s phone: who came for a trial.'],
  ['phone-call-task.jpg', 'Phone app showing a task to call Mei Ling about the trial class', 'The centre\'s phone: a reminder to call her.'],
]

function TuitionCaseStudy() {
  return (
    <>
      <a className="skip-link" href="#case-main">Skip to case study</a>
      <Header homePrefix="/" />
      <main id="case-main" className="case-study case-study--tuition">
        <section className="case-hero tuition-hero" aria-labelledby="case-title">
          <div className="container case-hero__grid">
            <div>
              <a className="back-link" href="/#projects">← Back to all projects</a>
              <p className="eyebrow">CRM and automation project</p>
              <h1 id="case-title">From first message to first class</h1>
              <p className="case-hero__lead">A trial-class system for a tuition centre. A parent can ask on WhatsApp, book a class herself and get a reminder. The staff can see who she is, what she booked and when to call her.</p>
              <div className="hero-actions"><a className="button button--primary" href="#video">Watch a parent's journey</a></div>
            </div>
            <aside className="case-status" aria-label="Project status">
              <span>Project status</span><strong>Built and tested as a demo</strong>
              <p>December 2026, with an invented centre and made-up families. Not used by a real centre yet.</p>
              <dl><div><dt>System</dt><dd>GoHighLevel: board, calendar, automations, phone app</dd></div><div><dt>Messages</dt><dd>WhatsApp Business</dd></div><div><dt>Pages</dt><dd>Landing page and booking confirmation page</dd></div></dl>
            </aside>
          </div>
        </section>

        <CaseSection id="problem" eyebrow="The problem" title="Parents ask on WhatsApp. Someone has to remember every one of them.">
          <div className="case-copy-grid"><p>A parent messages after dinner. She asks about fees, then trial classes, then which day. If the reply comes late, she may already be asking the next centre. After the trial, someone has to remember to follow up.</p><p>I started with job ads for tuition centre staff in Singapore and Malaysia, because they show the work centres pay people to do. The same tasks kept coming up: answering WhatsApp enquiries, arranging trial classes and following up afterwards. I haven't measured how much time a centre would save.</p></div>
        </CaseSection>

        <CaseSection id="journey" eyebrow="How it works" title="One parent, from first question to enrolment" introduction="Mrs Tan is looking for a Primary 4 Maths class. This is what she does, and what happens at the centre." tinted>
          <ol className="tuition-journey">{tuitionJourney.map(([parent, centre, who]) => (
            <li key={parent}><strong>{parent}</strong><span>{centre}</span><span className={`tuition-who${who === 'Person' ? ' tuition-who--person' : ''}`}>{who === 'Person' ? 'Staff' : 'Automatic'}</span></li>
          ))}</ol>
          <div className="tuition-phones">{phones.map(([file, alt, caption]) => <figure key={file}><img src={image(file)} alt={alt} loading="lazy" /><figcaption>{caption}</figcaption></figure>)}</div>
        </CaseSection>

        <CaseSection id="video" eyebrow="See it work" title="Two phones, one story" introduction="Filmed on a real phone. Silent, with captions. Waiting times are shortened for the demo.">
          <div className="tuition-videos">
            <div><h3>A parent's journey</h3><video controls preload="metadata" playsInline poster={image('parent-journey-poster.jpg')}><source src={`${mediaRoot}/video/parent-journey.mp4`} type="video/mp4" />Your browser cannot play this video.</video><p>From finding the centre to enrolling.</p></div>
            <div><h3>What if staff miss a message?</h3><video controls preload="metadata" playsInline poster={image('missed-message-poster.jpg')}><source src={`${mediaRoot}/video/missed-message.mp4`} type="video/mp4" />Your browser cannot play this video.</video><p>The question is flagged, and a person replies.</p></div>
          </div>
        </CaseSection>

        <CaseSection id="results" eyebrow="In testing" title="What I saw when I used it as a parent" tinted>
          <div className="metric-grid">{tuitionMetrics.map(([value, label]) => <article key={label}><strong>{value}</strong><span>{label}</span></article>)}</div>
        </CaseSection>

        <CaseSection id="found" eyebrow="What testing changed" title="Three things I only found by being the customer">
          <div className="case-card-grid case-card-grid--three">{tuitionFindings.map(({ title, text }) => <article className="case-card" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
        </CaseSection>

        <CaseSection id="screens" eyebrow="Behind the scenes" title="What the centre sees, and what runs underneath" tinted>
          <div className="tuition-screens">
            <Screen file="02-board.png" alt="Board with five stages: New enquiry, Trial booked, Trial attended, Enrolled and Not now, with 13 made-up families" caption="The board. Each card is a family, and most cards move by themselves. All families are made up." />
            <Screen file="03-whatsapp-workflow.png" alt="Automation that answers a WhatsApp enquiry with a menu and creates a card" caption="Answering a WhatsApp enquiry. New parents get a card and the menu (right). Parents already on the board still get an answer when they tap a button (left)." />
            <div className="tuition-screens__pair">
              <Screen file="04-reminders-workflow.png" alt="Automation that sends reminders 1 day and 2 hours before class" caption="Class reminders, 1 day and 2 hours before." />
              <Screen file="05-follow-up-workflow.png" alt="Automation that sends a day-after message, then creates a call task" caption="After the trial. It checks twice whether she has already decided, so a family that has enrolled isn't chased. Waits are 2 minutes here for the demo, and 1 day in real use." />
            </div>
            <Screen className="tuition-screens__narrow" file="06-funnel-sample-families.png" alt="Funnel chart: 11 enquiries, 8 trials booked, 5 attended, 3 enrolled" caption="Where families drop off, from enquiry to enrolment. These are sample families, not results." />
          </div>
        </CaseSection>

        <CaseSection id="tested" eyebrow="Tested" title="What I tried, and saw working">
          <ul className="tuition-list">{tuitionTested.map((item) => <li key={item}>{item}</li>)}</ul>
        </CaseSection>

        <CaseSection id="limits" eyebrow="Honest limits" title="What it doesn't do yet" tinted>
          <ul className="limitations-list">{tuitionLimits.map((item) => <li key={item}>{item}</li>)}</ul>
        </CaseSection>

        <CaseSection id="development" eyebrow="How I built it" title="Planned around the parent, tested on my own phone">
          <div className="case-long-copy"><p>I mapped the parent's journey first, then built each automation myself in GoHighLevel, step by step, and tested it on my own phone. The web pages follow what I saw local tuition centres do on their own sites. I used Claude as a guide, and to write the page code. The classroom photo in the video is AI-generated.</p><p>For a real centre, I'd start with its own classes, fees and wording, and connect its own WhatsApp number.</p></div>
        </CaseSection>

        <section className="case-actions" aria-labelledby="next-heading"><div className="container case-actions__inner"><div><p className="eyebrow">Explore further</p><h2 id="next-heading">See how I test a system by trying to break it</h2></div><div className="hero-actions"><a className="button button--primary" href="/projects/enquiry-followup/">Enquiry Follow-up System</a><a className="button button--secondary" href="/#projects">Back to all projects</a></div></div></section>
      </main>
      <Footer />
    </>
  )
}

export default TuitionCaseStudy
