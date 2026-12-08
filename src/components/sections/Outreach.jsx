import Reveal from '../ui/Reveal.jsx'
import { outreach } from '../../data/site.js'

export default function Outreach() {
  return (
    <section className="outreach" id="outreach">
      <div className="shell">
        <div className="outreach-header">
          <Reveal as="h2" className="outreach-title">
            {outreach.headline}
          </Reveal>
          <Reveal as="p" className="outreach-intro" delay={0.1}>
            {outreach.intro}
          </Reveal>
        </div>

        <div className="partners-grid">
          {outreach.partners.map((partner, index) => (
            <Reveal
              key={partner.name}
              as="article"
              className="partner-card"
              delay={index * 0.1}
              amount={0.2}
            >
              <div className="partner-visual">
                <img
                  src={partner.img}
                  alt={partner.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="partner-content">
                <h3 className="partner-name">{partner.name}</h3>
                <p className="partner-desc">{partner.desc}</p>
                <ul className="partner-activities">
                  {partner.activities.map((activity) => (
                    <li key={activity}>{activity}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {outreach.campaigns && outreach.campaigns.length > 0 && (
          <div className="campaigns-section">
            <Reveal as="h3" className="campaigns-title" delay={0.2}>
              Advocacy & Impact
            </Reveal>
            <div className="campaigns-grid">
              {outreach.campaigns.map((campaign, index) => (
                <Reveal
                  key={campaign.title}
                  as="article"
                  className="campaign-card"
                  delay={0.3 + index * 0.1}
                  amount={0.2}
                >
                  <div className="campaign-visual">
                    <img
                      src={campaign.img}
                      alt={campaign.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="campaign-content">
                    <h4 className="campaign-title">{campaign.title}</h4>
                    <p className="campaign-desc">{campaign.desc}</p>
                    <p className="campaign-impact">
                      <strong>Impact:</strong> {campaign.impact}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
