import { useState } from 'react'
import Reveal from '../ui/Reveal.jsx'
import Lightbox from '../ui/Lightbox.jsx'
import { gallery } from '../../data/site.js'

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="gallery" id="gallery">
      <div className="shell">
        <div className="gal-head">
          <h2 className="gal-title">OUR MOMENTS.</h2>
          <Reveal as="p" delay={0.1}>
            Workshops, cohorts and outreach from across the network.
          </Reveal>
        </div>

        <div className="masonry">
          {gallery.map((shot, index) => (
            <Reveal
              as="button"
              key={shot.id}
              type="button"
              className={`shot shot--${index + 1}`}
              delay={Math.min(index * 0.05, 0.3)}
              amount={0.1}
              y={18}
              onClick={() => setOpenIndex(index)}
              aria-label={`Open photograph: ${shot.title}, ${shot.tag}`}
            >
              <img
                src={shot.src}
                alt={shot.alt}
                loading="lazy"
                decoding="async"
                width="1000"
                height="1250"
              />
              <span className="shot-cap">
                <span>{shot.tag}</span>
                {shot.title}
              </span>
            </Reveal>
          ))}
        </div>

        <div className="gal-foot">
          <span>GPN Digital Genz · photo archive</span>
          <span>{String(gallery.length).padStart(2, '0')} photographs</span>
        </div>
      </div>

      <Lightbox
        items={gallery}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />
    </section>
  )
}
