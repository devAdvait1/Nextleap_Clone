import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Programs } from './components/Programs'
import { CareerSupport, EventsAndResources, FAQ, HiringPartners, Outcomes, PartnerStrip, Testimonials, WhyUs } from './components/Sections'
import { Footer } from './components/Footer'
import { CoursePage, RecordedCoursePage, SimplePage, StrategyCallPage } from './components/GenericRoutes'
import { courses } from './data/routes'
import './App.css'

function HomePage() {
  return (
    <>
      <Header />
      <Hero />
      <PartnerStrip />
      <WhyUs />
      <HiringPartners />
      <Testimonials />
      <Programs />
      <CareerSupport />
      <Outcomes />
      <EventsAndResources />
      <FAQ />
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/uk" element={<HomePage />} />
        {courses.map((course) => (
          <Route key={course.slug} path={`/uk/${course.slug}`} element={<CoursePage course={course} />} />
        ))}
        {courses.filter((course) => ['data-analytics', 'data-science', 'generative-ai', 'cyber-security'].includes(course.slug)).map((course) => (
          <Route key={`recorded-${course.slug}`} path={`/uk/recorded-courses/${course.slug}`} element={<RecordedCoursePage course={course} />} />
        ))}
        <Route path="/uk/strategy-call" element={<StrategyCallPage />} />
        <Route path="/uk/about-us" element={<SimplePage title="About NextLeap Education" eyebrow="About us" content={['NextLeap Education helps career changers and working professionals build practical, job-ready skills through expert-led learning, projects and career support.', 'Our programmes combine live or recorded study with mentorship, portfolio development and career guidance.']} />} />
        <Route path="/uk/accreditations" element={<SimplePage title="Accreditations" eyebrow="Why NextLeap" content={['Explore programme credentials and industry-recognised learning designed to demonstrate practical capability.', 'Accreditation details vary by programme. Contact our team to confirm current certification terms.']} />} />
        <Route path="/uk/career-paths" element={<SimplePage title="Career Paths" eyebrow="Why NextLeap" content={['Explore career paths across data, AI, cyber security, finance and operations.', 'Our advisors can help you compare a suitable programme with your experience and goals.']} />} />
        <Route path="/uk/industry-projects" element={<SimplePage title="Industry Projects" eyebrow="Why NextLeap" content={['Build practical portfolio projects inspired by real workplace problems.', 'Projects help you apply your learning and demonstrate capability to employers.']} />} />
        <Route path="/uk/placement-support" element={<SimplePage title="Career Support" eyebrow="Why NextLeap" content={['Receive guidance with CVs, LinkedIn profiles, interview preparation and portfolio development.', 'Support varies by programme and should be confirmed before enrolment.']} />} />
        <Route path="/uk/career-guides" element={<SimplePage title="Career Guides" eyebrow="Resources" content={['Explore role guides, learning pathways and practical career planning resources.', 'Choose a technology field and build a structured plan for your next step.']} />} />
        <Route path="/uk/ebooks" element={<SimplePage title="E-Books" eyebrow="Resources" content={['Download practical guides covering technology careers, learning plans and professional development.']} />} />
        <Route path="/uk/success-stories" element={<SimplePage title="Success Stories" eyebrow="Resources" content={['Read learner experiences and understand how practical projects, mentorship and career support can shape a learning journey.']} />} />
        <Route path="/uk/faq" element={<SimplePage title="Frequently Asked Questions" eyebrow="Resources" content={['Our programmes are delivered online. Live programmes run on a scheduled timetable; recorded programmes support independent study.', 'Career support varies by programme. Contact us for current certificate, access and support terms.']} />} />
        <Route path="/uk/contact-us" element={<SimplePage title="Contact Us" eyebrow="Get in touch" content={['Speak with our team about programme options, learning formats and career goals.', 'Call +44 74419 24582 or email support@nextleapeducation.com.']} />} />
        <Route path="/uk/career-assessment" element={<SimplePage title="Career Assessment" eyebrow="Career" content={['Complete a structured career conversation and identify the technology role that best matches your experience and goals.']} />} />
        <Route path="/uk/career" element={<SimplePage title="Careers at NextLeap" eyebrow="Career" content={['Explore opportunities to help learners build practical technology skills and succeed in their careers.']} />} />
        <Route path="/uk/cv-templates" element={<SimplePage title="CV Templates" eyebrow="Career Resources" content={['Use professional CV structures and practical guidance to present your skills clearly to employers.']} />} />
        <Route path="/uk/interview-tips" element={<SimplePage title="Interview Tips" eyebrow="Career Resources" content={['Prepare for behavioural and technical interviews with structured practice, feedback and portfolio preparation.']} />} />
        <Route path="/uk/industry-blogs" element={<SimplePage title="Industry Blogs" eyebrow="Career Resources" content={['Read career insights, technology trends and professional development articles.']} />} />
        <Route path="/uk/blog" element={<SimplePage title="NextLeap Blog" eyebrow="Insights" content={['Explore technology, career and industry articles from the NextLeap education team.']} />} />
        <Route path="/uk/corporate-training" element={<SimplePage title="Corporate Training" eyebrow="For organisations" content={['Build tailored technology capability programmes for teams and organisations.', 'Compare live and blended learning options with our corporate team.']} />} />
        <Route path="/uk/live-vs-recorded-courses" element={<SimplePage title="Compare Learning Formats" eyebrow="Course formats" content={['Live mentor-led courses include scheduled sessions and mentor interaction. Recorded courses provide flexible independent study.', 'Ask our team which format fits your schedule and learning goals.']} />} />
        <Route path="/go/masters" element={<SimplePage title="Master's Programmes" eyebrow="Advanced programmes" content={['Compare advanced technology programmes and specialist learning pathways.']} />} />
        <Route path="/uk/masters-programs" element={<SimplePage title="Master's Programmes" eyebrow="Advanced programmes" content={['Compare advanced technology programmes and specialist learning pathways.']} />} />
        <Route path="/go/enroll" element={<SimplePage title="Enrol Now" eyebrow="NextLeap Education" content={['Choose a programme and speak with an advisor to confirm availability, fees and learning format.']} />} />
        <Route path="/go/webinar" element={<SimplePage title="Live Expert Webinars" eyebrow="Events" content={['Reserve a place in a live technology webinar or career session.']} />} />
        <Route path="/uk/become-an-instructor" element={<SimplePage title="Become an Instructor" eyebrow="Careers" content={['Teach practical, career-focused technology skills with NextLeap Education.']} />} />
        <Route path="/uk/internship-program" element={<SimplePage title="Internship Programme" eyebrow="Career opportunities" content={['Explore practical work experience opportunities and programme entry requirements.']} />} />
        <Route path="/uk/hiring-partners" element={<SimplePage title="Hiring Partners" eyebrow="Our network" content={['Explore organisations across technology, finance, consulting and other sectors that employ or engage technology talent.']} />} />
        <Route path="/uk/verify-certificate" element={<SimplePage title="Verify Certificate" eyebrow="Certificate verification" content={['Use the certificate verification service to confirm learner credentials with NextLeap Education.']} />} />
        <Route path="/uk/privacy-policy" element={<SimplePage title="Privacy Policy" eyebrow="Legal" content={['This placeholder explains how a website handles personal information. Replace with approved legal text before launch.']} />} />
        <Route path="/uk/terms-conditions" element={<SimplePage title="Terms and Conditions" eyebrow="Legal" content={['This placeholder contains general programme terms. Replace with approved terms before launch.']} />} />
        <Route path="/uk/refund-and-cancellations" element={<SimplePage title="Refund and Cancellations" eyebrow="Legal" content={['Review programme refund and cancellation terms with the NextLeap admissions team before enrolment.']} />} />
        <Route path="*" element={<SimplePage title="Page Not Found" eyebrow="404" content={['The requested page could not be found. Explore our programmes or contact the team for help.']} />} />
      </Routes>
    </BrowserRouter>
  )
}
