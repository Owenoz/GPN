import { cities } from '../../data/site.js'

const UGANDA_PATH =
  'M 605.5,728.0 L 590.5,728.0 L 565.9,728.0 L 541.4,728.0 L 516.8,728.0 L 492.3,728.0 L 467.7,728.0 L 443.2,728.0 L 418.6,728.0 L 394.1,728.0 L 369.5,728.0 L 345.0,728.0 L 320.4,728.0 L 295.9,728.0 L 271.3,728.0 L 246.8,728.0 L 222.2,728.0 L 197.7,728.0 L 183.2,728.0 L 180.2,727.6 L 178.2,727.0 L 169.0,728.7 L 159.4,734.8 L 149.2,737.3 L 138.3,736.3 L 136.9,737.0 L 131.4,736.8 L 123.4,736.4 L 116.3,738.0 L 110.8,743.3 L 105.2,752.4 L 95.1,762.8 L 87.2,772.1 L 80.5,778.7 L 65.2,789.5 L 56.8,792.7 L 52.7,792.2 L 50.2,790.1 L 45.4,776.3 L 42.4,774.1 L 12.6,781.2 L 8.1,781.3 L 8.5,777.0 L 6.3,744.5 L 6.0,724.6 L 9.9,712.1 L 12.1,697.7 L 12.4,685.0 L 17.9,663.4 L 15.8,650.5 L 22.9,605.1 L 24.8,597.8 L 27.5,575.8 L 31.9,569.1 L 35.8,566.4 L 40.9,553.0 L 50.7,531.5 L 57.5,520.4 L 56.0,496.3 L 57.1,479.8 L 58.6,476.2 L 73.0,470.1 L 91.8,454.9 L 99.7,437.0 L 110.8,425.6 L 132.5,418.2 L 132.5,418.1 L 196.7,356.8 L 226.5,323.7 L 239.5,306.8 L 240.0,300.7 L 242.4,292.7 L 237.2,286.5 L 231.0,280.8 L 229.0,275.6 L 223.6,273.0 L 215.9,273.1 L 210.9,269.3 L 205.1,261.9 L 199.3,257.2 L 181.1,257.6 L 167.1,250.0 L 167.3,239.6 L 172.8,219.2 L 183.4,195.8 L 184.0,189.4 L 182.5,183.9 L 179.9,179.2 L 175.1,174.5 L 170.6,168.9 L 174.1,152.1 L 180.8,135.6 L 186.3,127.4 L 191.7,118.2 L 190.1,110.6 L 182.3,106.9 L 186.4,99.5 L 194.9,87.0 L 211.2,74.5 L 225.6,66.1 L 235.3,66.0 L 254.0,72.7 L 270.9,80.6 L 280.2,81.0 L 291.5,77.7 L 314.8,63.7 L 320.4,68.2 L 327.3,76.7 L 334.7,90.7 L 349.4,97.1 L 356.4,101.5 L 361.5,102.8 L 364.3,101.7 L 369.9,90.7 L 376.6,84.6 L 389.1,77.1 L 416.6,71.0 L 436.2,69.2 L 444.5,67.9 L 458.4,64.3 L 480.4,53.0 L 502.1,67.6 L 525.6,70.4 L 548.4,70.3 L 555.3,65.9 L 559.3,62.5 L 583.2,38.5 L 615.6,6.0 L 637.1,51.8 L 644.6,54.4 L 643.5,58.4 L 641.7,62.3 L 655.8,73.3 L 673.2,79.1 L 679.4,84.8 L 679.9,90.9 L 674.1,117.6 L 675.1,125.3 L 680.8,152.1 L 691.1,158.1 L 700.3,185.1 L 718.8,196.5 L 721.4,199.8 L 725.7,212.9 L 731.4,227.3 L 735.8,230.6 L 738.5,231.4 L 744.0,246.6 L 740.9,255.2 L 745.1,281.1 L 752.0,304.3 L 753.9,332.0 L 754.0,344.2 L 753.8,351.7 L 752.2,362.2 L 748.9,368.3 L 743.0,374.3 L 736.4,383.6 L 730.7,393.6 L 727.1,398.5 L 729.9,413.5 L 729.2,417.4 L 727.7,419.3 L 719.3,421.6 L 708.6,425.6 L 702.0,429.6 L 692.8,437.1 L 685.4,445.4 L 675.6,469.5 L 659.3,488.3 L 656.5,494.5 L 641.1,505.8 L 634.3,519.6 L 630.0,536.6 L 624.0,548.7 L 611.1,565.4 L 608.1,591.8 L 608.5,644.4 L 605.1,704.4 L 605.5,728.0 Z'

const hub = cities.find((city) => city.hub)
const spokes = cities.filter((city) => !city.hub)
const labels = [
  { name: 'Gulu', x: 352, y: 189 },
  { name: 'Mbale', x: 626, y: 452, anchor: 'end' },
  { name: 'Mbarara', x: 172, y: 692 },
]

const regionGroups = ['central', 'eastern', 'northern', 'western']

export default function UgandaMap({ activeRegion = null, onRegionHover = () => {} }) {
  return (
    <figure className="uga-map">
      <svg
        viewBox="0 0 760 798.7"
        role="img"
        aria-label="Map of Uganda showing training locations across the Central, Eastern, Northern and Western regions"
        className="uga-svg"
      >
        <path className="uga-land" d={UGANDA_PATH} />

        <g aria-hidden="true">
          {spokes.map((city) => (
            <path
              key={`link-${city.name}`}
              className="uga-link"
              d={`M${hub.x} ${hub.y} Q ${(hub.x + city.x) / 2} ${(hub.y + city.y) / 2 - 60} ${city.x} ${city.y}`}
            />
          ))}
        </g>

        {regionGroups.map((region) => (
          <g
            key={region}
            className={`uga-citygroup${activeRegion && activeRegion !== region ? ' dim' : ''}`}
            onPointerEnter={() => onRegionHover(region)}
            onPointerLeave={() => onRegionHover(null)}
          >
            {cities
              .filter((city) => city.region === region && !city.hub)
              .map((city) => (
                <circle key={city.name} className="uga-city" cx={city.x} cy={city.y} r="5.5">
                  <title>{city.name}</title>
                </circle>
              ))}
          </g>
        ))}

        <circle className="uga-ring" cx={hub.x} cy={hub.y} r="9" fill="none" />
        <circle className="uga-city uga-city--hub" cx={hub.x} cy={hub.y} r="8.5">
          <title>Kampala</title>
        </circle>
        <text className="uga-label uga-label--hub" x="452" y="537">
          KAMPALA
        </text>
        {labels.map((label) => (
          <text
            className="uga-label"
            key={label.name}
            x={label.x}
            y={label.y}
            textAnchor={label.anchor ?? 'start'}
            aria-hidden="true"
          >
            {label.name}
          </text>
        ))}
      </svg>
      <figcaption className="sr-only">
        Kampala is the network hub. Training locations also run in Jinja, Masaka, Mbale, Soroti, Gulu,
        Arua, Lira, Mbarara, Fort Portal, Hoima and Kabale.
      </figcaption>
    </figure>
  )
}
