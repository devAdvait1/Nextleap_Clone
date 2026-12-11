import { ArrowLeft, ArrowRight, BriefcaseBusiness, CheckCircle2, FileText, GraduationCap, Pause, Play } from 'lucide-react'
import { useState } from 'react'
import { faqs } from '../data/content'

export function PartnerStrip() {
  return (
    <section className="partner-strip" aria-label="Training partner logos">
      <div className="partner-strip-track">
        {[1, 2, 3, 4, 1, 2, 3, 4].map((logo, index) => (
          <img key={`${logo}-${index}`} src={`/assets/img/logo/${logo}.png`} alt={logo === 2 ? 'Microsoft' : logo === 4 ? 'NVIDIA' : 'Training partner'} />
        ))}
      </div>
    </section>
  )
}

export function WhyUs() {
  return (
    <section className="why-reference" id="why">
      <div className="why-reference-grid">
        <div className="why-reference-main">
          <span className="eyebrow">Why learners choose NextLeap</span>
          <h2>Build practical skills for your<br />next step in technology.</h2>
          <div className="why-reference-list">
            <p><b>Practical learning</b> Work on projects that help you apply what you learn. <b>Career guidance</b> Ask about CV support, interview practice and portfolio feedback. <b>Flexible study</b> Compare live and recorded formats before choosing.</p>
          </div>
        </div>
        <div className="why-reference-side">
          <article className="why-reference-card why-card-blue">
            <h3>Flexible Online<br />Learning</h3>
            <p>Explore live and recorded<br />study options for your goals.</p>
            <img src="/assets/img/illustration/4.png" alt="" />
          </article>
          <article className="why-reference-card why-card-white">
            <h3>Expert Mentors</h3>
            <img src="/assets/img/illustration/5.png" alt="" />
            <strong>Practical</strong>
          </article>
        </div>
      </div>
    </section>
  )
}

export function HiringPartners() {
  const names = [
    'Salesforce', 'NVIDIA', 'Snowflake', 'Databricks', 'OpenAI',
    'ServiceNow', 'Deloitte', 'KPMG', 'McKinsey & Company', 'Accenture',
    'PwC', 'EY', 'Cognizant', 'Capgemini', 'JPMorgan Chase',
  ]
  const [paused, setPaused] = useState(false)
  const [offset, setOffset] = useState(0)
  const visibleNames = [...names, ...names]

  return (
    <section className="hiring-partners" id="hiring-partners">
      <div className="hiring-partners-heading">
        <span className="eyebrow">Career opportunities</span>
        <h2>Our Hiring Partners</h2>
        <p>A selection of leading organisations across industries, with many more employers to explore.</p>
      </div>
      <div className="hiring-partners-controls">
        <button type="button" aria-label="Previous hiring partners" onClick={() => setOffset((value) => Math.max(0, value - 208))}><ArrowLeft size={16} /></button>
        <button type="button" className="pause-button" aria-label={paused ? 'Play hiring partners' : 'Pause hiring partners'} onClick={() => setPaused((value) => !value)}>
          {paused ? <Play size={14} /> : <Pause size={13} />}
          <span>{paused ? 'Play' : 'Pause'}</span>
        </button>
        <button type="button" aria-label="Next hiring partners" onClick={() => setOffset((value) => value + 208)}><ArrowRight size={16} /></button>
      </div>
      <div className={paused ? 'hiring-partner-window hiring-partner-paused' : 'hiring-partner-window'}>
        <div className="hiring-partner-track" style={{ transform: `translateX(-${offset}px)` }} aria-live="polite">
          {visibleNames.map((name, index) => (
            <article className="hiring-partner-card" key={`${name}-${index}`}>
              <div className={`partner-logo partner-logo-${index % 5}`} aria-hidden="true">
                {name === 'Salesforce' && <span className="salesforce-mark"><b>☁</b></span>}
                {name === 'NVIDIA' && <span className="nvidia-mark">NVIDIA</span>}
                {name === 'Snowflake' && <span className="snowflake-mark">SNOWFLAKE</span>}
                {name === 'Databricks' && <span className="databricks-mark">databricks</span>}
                {name === 'OpenAI' && <span className="openai-mark">OpenAI</span>}
                {name === 'ServiceNow' && <span className="servicenow-mark">ServiceNow</span>}
                {name === 'Deloitte' && <span className="deloitte-mark">Deloitte<b>.</b></span>}
                {name === 'KPMG' && <span className="kpmg-mark">KPMG</span>}
                {name === 'McKinsey & Company' && <span className="mckinsey-mark">McKinsey &amp; Company</span>}
                {name === 'Accenture' && <span className="accenture-mark">accenture <b>›</b></span>}
                {name === 'PwC' && <span className="pwc-mark">pwc</span>}
                {name === 'EY' && <span className="ey-mark">EY</span>}
                {name === 'Cognizant' && <span className="cognizant-mark">Cognizant</span>}
                {name === 'Capgemini' && <span className="capgemini-mark">Capgemini</span>}
                {name === 'JPMorgan Chase' && <span className="jpmorgan-mark">JPMorgan Chase</span>}
              </div>
              <strong>{name}</strong>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CareerSupport() {
  const steps = [
    'Personalised career guidance',
    'CV and LinkedIn optimisation',
    'Mock interviews',
    'Portfolio and project reviews',
    'Career workshops',
    'Job search strategies',
  ]
  const [active, setActive] = useState(0)

  return (
    <section className="career-reference" id="career-support">
      <div className="career-reference-grid">
        <div className="career-reference-image">
          <img src={`/assets/img/how/${active + 1}.jpg`} alt={steps[active]} />
        </div>
        <div className="career-reference-content">
          <span className="eyebrow">How we help you get hired</span>
          <h2>From Learning to Landing Your<br />Next Opportunity</h2>
          <div className="career-reference-list">
            {steps.map((step, index) => (
              <button
                type="button"
                key={step}
                className={active === index ? 'career-reference-step active' : 'career-reference-step'}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{step}</strong>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Outcomes() {
  return (
    <section className="outcomes-reference" id="success-stories">
      <div className="outcomes-reference-heading">
        <span className="eyebrow">Student outcomes</span>
        <h2>Learning That Leads to Career Growth</h2>
      </div>
      <div className="outcomes-reference-grid">
        <article className="outcomes-visual">
          <img src="/assets/img/illustration/2.png" alt="Student outcomes" />
          <div className="outcomes-robot">
            <span>AI</span>
            <b>NextLeap Education</b>
          </div>
        </article>
        <article className="outcomes-card outcomes-card-light outcomes-portfolio">
          <BriefcaseBusiness size={36} />
          <h3>Industry-ready portfolio</h3>
          <p>Build a professional portfolio with practical projects that demonstrate your skills and help you stand out to employers.</p>
        </article>
        <article className="outcomes-card outcomes-card-light outcomes-skills">
          <FileText size={36} />
          <h3>In-demand technical skills</h3>
          <p>Develop expertise in today's most sought-after technologies, including Data Analytics, Data Science, Generative AI, and Cyber Security.</p>
        </article>
        <article className="outcomes-card outcomes-card-light outcomes-mindset">
          <GraduationCap size={36} />
          <h3>Job-ready mindset</h3>
          <p>Gain confidence, problem-solving abilities and practical experience needed to succeed in today's competitive job market.</p>
        </article>
        <article className="outcomes-card outcomes-card-light outcomes-projects">
          <CheckCircle2 size={36} />
          <h3>Hands-on project exp.</h3>
          <p>Apply your learning through real-world projects that strengthen your technical skills and prepare you for workplace challenges.</p>
        </article>
        <article className="outcomes-dark">
          <p>Our learners graduate with practical skills, industry-relevant experience, and the confidence to take the next step towards a successful tech career.</p>
        </article>
      </div>
    </section>
  )
}

export function Testimonials() {
  const testimonials = [
    {
      type: 'video',
      name: 'Harshvardhini',
      quote: 'I had zero background in data analytics and always felt it was too technical for me. But this bootcamp made everything simple and easy to follow.',
    },
    {
      type: 'quote',
      name: 'Jack Davies',
      role: 'Student',
      quote: 'I had zero background in data analytics and always felt it was too technical for me. But this bootcamp made everything simple and easy to follow. The way AI tools like ChatGPT were used to explain concepts really helped me understand faster without getting overwhelmed.',
    },
    {
      type: 'video',
      name: 'Anushree Mishra',
      quote: 'The best part was how beginner-friendly everything was. SQL and Excel felt difficult before, but now I feel confident learning on my own.',
    },
    {
      type: 'quote',
      name: 'Oliver Smith',
      role: 'Career Switcher',
      quote: 'The best part was how beginner-friendly everything was. I was always scared of SQL and Excel, but the instructor explained things step by step in a very simple way.',
    },
    {
      type: 'quote',
      name: 'Thomas Evans',
      role: 'UK',
      quote: 'Using ChatGPT for data analysis was honestly a game changer. Instead of getting stuck on formulas and queries, I could actually understand what was happening.',
    },
    {
      type: 'quote',
      name: 'Olivia Taylor',
      role: 'Beginner',
      quote: 'Everything was explained in a very practical and simple way. I liked how we focused on understanding instead of memorising.',
    },
    {
      type: 'quote',
      name: 'Amelia Jones',
      role: 'Student',
      quote: 'This was perfect for beginners like me. The live sessions, examples, and AI tools made everything easy to follow.',
    },
    {
      type: 'quote',
      name: 'James Wilson',
      role: 'Career Switcher',
      quote: 'I was always confused about where to start with data analytics. This bootcamp gave me a clear direction and removed a lot of confusion.',
    },
  ]

  return (
    <section className="testimonials-reference" id="hear-it-from-them">
      <div className="testimonials-reference-heading">
        <span className="eyebrow">Hear it from them</span>
        <h2>See what's possible here</h2>
      </div>
      <div className="testimonials-reference-grid">
        {testimonials.map((testimonial, index) => (
          <article className={testimonial.type === 'video' ? 'testimonial-card testimonial-video' : 'testimonial-card testimonial-quote'} key={`${testimonial.name}-${index}`}>
            {testimonial.type === 'video' ? (
              <>
                <img src="/assets/img/projects/12.jpg" alt="" />
                <button type="button" className="testimonial-play" aria-label={`Play ${testimonial.name} testimonial`}>
                  <span>▶</span>
                </button>
                <strong>{testimonial.name}</strong>
              </>
            ) : (
              <>
                <div className="testimonial-copy">
                  <p>{testimonial.quote}</p>
                </div>
                <div className="testimonial-person">
                  <strong>{testimonial.name}{testimonial.role ? `, ${testimonial.role}` : ''}</strong>
                  <span aria-label="LinkedIn">in</span>
                </div>
              </>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

export function EventsAndResources() {
  return (
    <section className="resources section" id="events">
      <div className="event-card">
        <span className="eyebrow">Upcoming events</span><h2>Learn, explore and grow</h2>
        <div className="event-row"><b>AI &amp; Data Analytics Bootcamp</b><span>Live practical session</span><a href="#contact">Reserve spot</a></div>
        <div className="event-row"><b>Free Career Strategy Session</b><span>Personal career guidance</span><a href="#contact">Book now</a></div>
      </div>
      <div className="resource-card" id="career-resources">
        <span className="eyebrow">Career resources</span><h2>Free support for your career journey</h2>
        <ul><li>Career roadmaps</li><li>CV templates</li><li>Interview tips</li><li>Industry articles</li></ul>
        <a className="button button-primary" href="#contact">Explore resources</a>
      </div>
    </section>
  )
}

export function FAQ() {
  return (
    <section className="faq section" id="faq">
      <div className="faq-heading"><span className="eyebrow">Frequently asked questions</span><h2>Have questions? We’re here to help.</h2></div>
      <div className="faq-list">
        {faqs.map(([question, answer]) => (
          <details key={question}><summary>{question}</summary><p>{answer}</p></details>
        ))}
      </div>
    </section>
  )
}
