import { ArrowRight } from 'lucide-react'
import { programmes } from '../data/content'

export function Programs() {
  return (
    <section className="programmes-reference section" id="programmes">
      <div className="section-heading">
        <span className="eyebrow">Explore our programmes</span>
        <h2>Data Analytics, Data Science, Generative<br />AI and Cyber Security Courses</h2>
        <p>Explore four skill programmes in live mentor-led and recorded formats. Compare the subject and learning format that fit your goals.</p>
      </div>
      <div className="programme-reference-grid">
        {programmes.map((programme) => (
          <article className="programme-reference-row" key={programme.title}>
            <a className="programme-reference-image" href={`/uk/${programme.slug}`}>
              <img src={programme.image} alt={programme.title} />
            </a>
            <div className="programme-reference-main">
              <p>{programme.badge} · {programme.detail}</p>
              <h3><a href={`/uk/${programme.slug}`}>{programme.title} Programme: {programme.detail}</a></h3>
              <div className="programme-reference-bottom">
                <div className="programme-reference-price">
                  <span>{Math.round((1 - Number(String(programme.price).replace(/[^\d]/g, '')) / Number(String(programme.oldPrice).replace(/[^\d]/g, ''))) * 100)}% OFF</span>
                  <s>{programme.oldPrice}</s>
                  <strong>{programme.price}</strong>
                </div>
                <a className="programme-reference-explore" href={`/uk/${programme.slug}`}>Explore more <ArrowRight size={16} /></a>
              </div>
            </div>
            <a className="programme-reference-enrol" href="/go/enroll">Enrol Now</a>
          </article>
        ))}
      </div>
    </section>
  )
}
