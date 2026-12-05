import { useState } from 'react'
import Reveal from '../ui/Reveal.jsx'
import StatCounter from '../ui/StatCounter.jsx'
import UgandaMap from '../ui/UgandaMap.jsx'
import { RefreshCw } from 'lucide-react'
import { regions, stats } from '../../data/site.js'

/**
 * Impact figures are editable placeholders. Regional rows must keep summing to
 * the four headline totals (2,400 / 1,600 / 38 / 120).
 */
export default function Impact() {
  const [activeRegion, setActiveRegion] = useState(null)

  return (
    <section className="impact" id="impact">
      <div className="shell">
        <div className="impact-head">
          <h2 className="impact-title">BUILDING A DIGITALLY EMPOWERED UGANDA.</h2>
          <Reveal as="p" delay={0.1}>
            Our training runs in schools, community centres and partner labs across four regions.
          </Reveal>
        </div>

        <div className="impact-grid">
          <Reveal y={16}>
            <UgandaMap activeRegion={activeRegion} onRegionHover={setActiveRegion} />
          </Reveal>

          <div className="impact-data">
            <div className="stat-grid">
              {stats.map((stat) => (
                <StatCounter key={stat.label} value={stat.value} label={stat.label} />
              ))}
            </div>

            <Reveal className="region-table" delay={0.1}>
              <div className="thead" aria-hidden="true">
                <span>Region</span>
                <span className="num">Young people</span>
                <span className="num">Girls</span>
                <span className="num">Communities</span>
                <span className="num">Sessions</span>
              </div>
              {regions.map((region) => (
                <div
                  className={`row${activeRegion === region.id ? ' is-active' : ''}`}
                  key={region.id}
                  onPointerEnter={() => setActiveRegion(region.id)}
                  onPointerLeave={() => setActiveRegion(null)}
                >
                  <b>{region.name}</b>
                  <span className="num">{region.people.toLocaleString('en-US')}</span>
                  <span className="num">{region.girls.toLocaleString('en-US')}</span>
                  <span className="num">{region.communities}</span>
                  <span className="num">{region.sessions}</span>
                </div>
              ))}
            </Reveal>

            <Reveal className="impact-foot" delay={0.16}>
              <RefreshCw aria-hidden="true" strokeWidth={1.7} />
              Figures updated December 2026
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
