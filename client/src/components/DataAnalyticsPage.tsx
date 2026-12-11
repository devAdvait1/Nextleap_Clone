import { Header } from './Header'
import { Footer } from './Footer'

export function DataAnalyticsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="da-banner">
          <div className="container da-container">
            <div className="da-top">
              <h1>Online Data Analytics Course to Build Real World Skills</h1>
              <div className="da-summary">
                <p>Master in-demand analytical skills through our Online Data Analytics Course. Learn from industry experts, work on real-world projects, earn a recognised Data Analytics Certification, and prepare for a successful career in data.</p>
                <div className="da-actions">
                  <a className="da-btn da-btn-light" href="#contact">Enrol Now <span>→</span></a>
                  <a className="da-btn da-btn-outline" href="#contact">Download Curriculum</a>
                  <a className="da-btn da-btn-light da-btn-full" href="#contact">Book a Strategy Call</a>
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
                <img src="/assets/img/course-detail-1.jpg" alt="Online Data Analytics Course" />
              </div>
            </div>
          </div>
        </section>
        <section className="da-overview" id="contact">
          <div className="container da-overview-grid">
            <div>
              <h2>Build the practical skills, confidence, and experience needed to become a job-ready Data Analyst.</h2>
              <p>Our Online Data Analytics Course is designed for beginners and professionals who want to develop industry-relevant analytical skills. Through hands-on learning, real-world business projects, and expert mentorship, you’ll learn how to collect, analyse, visualise, and communicate data to solve business challenges and make informed decisions.</p>
            </div>
            <div>
              <h2>Become a Job-Ready Data Analyst</h2>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
