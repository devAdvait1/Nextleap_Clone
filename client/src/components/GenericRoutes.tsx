import { Header } from './Header'
import { Footer } from './Footer'
import type { CourseRoute } from '../data/routes'

export function CoursePage({ course }: { course: CourseRoute }) {
  return (
    <>
      <Header />
      <main>
        <section className="da-banner">
          <div className="container da-container">
            <div className="da-top">
              <h1>Online {course.title} Course to Build Real World Skills</h1>
              <div className="da-summary">
                <p>{course.detail} Earn an industry-relevant certification and prepare for a successful technology career.</p>
                <div className="da-actions">
                  <a className="da-btn da-btn-light" href="/go/enroll">Enrol Now <span>→</span></a>
                  <a className="da-btn da-btn-outline" href="/uk/cv-templates">Download Curriculum</a>
                  <a className="da-btn da-btn-light da-btn-full" href="/uk/strategy-call">Book a Strategy Call</a>
                </div>
              </div>
            </div>
            <div className="da-bottom">
              <aside className="da-highlights">
                <h2>Course Highlights</h2>
                <ul>
                  <li>✔ Real-World Projects</li>
                  <li>✔ Industry Certification</li>
                  <li>✔ Expert Mentorship</li>
                  <li>✔ Career Support</li>
                </ul>
              </aside>
              <div className="da-image">
                <img src={course.image} alt={`Online ${course.title} Course`} />
              </div>
            </div>
          </div>
        </section>
        <section className="generic-course-overview">
          <div className="container generic-course-grid">
            <div>
              <span className="eyebrow">Programme overview</span>
              <h2>Build practical skills, confidence and experience for a job-ready career.</h2>
              <p>Learn through practical projects, expert-led sessions and workplace-focused assignments. Compare live and recorded formats before choosing the study style that fits your goals.</p>
              <a className="button button-primary" href="/uk/strategy-call">Talk to an advisor</a>
            </div>
            <div>
              <span className="eyebrow">Skills you'll learn</span>
              <div className="skill-grid">
                {course.skills.map((skill) => <div key={skill}><b>✓</b><span>{skill}</span></div>)}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export function RecordedCoursePage({ course }: { course: CourseRoute }) {
  return (
    <CoursePage course={{ ...course, detail: `${course.detail} Study independently with structured recorded lessons, assignments and a flexible pace.` }} />
  )
}

export function SimplePage({ title, eyebrow, content }: { title: string; eyebrow: string; content: string[] }) {
  return (
    <>
      <Header />
      <main className="simple-page">
        <section className="simple-page-hero">
          <div className="container">
            <span className="eyebrow">{eyebrow}</span>
            <h1>{title}</h1>
          </div>
        </section>
        <section className="simple-page-content">
          <div className="container">
            {content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <a className="button button-primary" href="/uk/strategy-call">Book a strategy call</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export function StrategyCallPage() {
  return (
    <>
      <Header />
      <main className="simple-page strategy-page">
        <section className="simple-page-hero">
          <div className="container">
            <span className="eyebrow">Free consultation</span>
            <h1>Book a Strategy Call</h1>
          </div>
        </section>
        <section className="strategy-form-section">
          <div className="container">
            <form className="strategy-form" onSubmit={(event) => event.preventDefault()}>
              <label>Full name<input type="text" name="name" required /></label>
              <label>Email address<input type="email" name="email" required /></label>
              <label>Phone number<input type="tel" name="phone" /></label>
              <label>Programme of interest<select name="programme"><option>Data Analytics</option><option>Data Science</option><option>Generative AI</option><option>Cyber Security</option><option>Investment Banking</option><option>Supply Chain & Logistics</option></select></label>
              <button type="submit">Request strategy call</button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

