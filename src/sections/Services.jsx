import SectionHeading from '../components/SectionHeading.jsx'

const services = [
  {
    title: 'Keep track of every enquiry',
    text: 'Customers get a reply within seconds, and you see one list of who is still waiting to hear from you.',
    link: '/projects/enquiry-followup/',
    proof: 'See the enquiry follow-up system',
    tool: 'Make',
  },
  {
    title: 'Take a customer from first message to booking',
    text: 'They ask on WhatsApp, book by themselves and get reminders. Your staff see everyone on one board and know who to call.',
    link: '/projects/tuition-centre/',
    proof: 'See the tuition centre system',
    tool: 'GoHighLevel',
  },
  {
    title: 'Turn messy messages into something you can use',
    text: 'AI reads what a customer wrote and lists what they want. Code checks it. You make the decisions and approve what goes out.',
    link: '/projects/whatsapp-quote/',
    proof: 'See the WhatsApp quote assistant',
    tool: 'n8n and AI',
  },
  {
    title: 'Build the web app behind it',
    text: 'Pages your customers use and screens your staff work from, with logins, bookings and a database.',
    link: '/projects/tastelocal/',
    proof: 'See the TasteLocal platform',
    tool: 'React and Django',
  },
]

function Services() {
  return (
    <section className="section section--tinted" id="what-i-can-do" aria-labelledby="services-heading">
      <div className="container">
        <SectionHeading eyebrow="What I can do" title="Everyday problems I can help a small business fix" introduction="Each one links to a demo I built and tested, including what it doesn't do yet." titleId="services-heading" />
        <div className="services-grid">
          {services.map(({ title, text, link, proof, tool }) => (
            <article className="service-card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
              <a className="text-link" href={link}>{proof}</a>
              <span>Built with {tool}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
