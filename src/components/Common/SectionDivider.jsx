/**
 * SectionDivider — Reference 1 inspired organic curved SVG transitions
 * between Warm Ivory (#f5f2ec) and Deep Charcoal (#1f2d3a) surfaces.
 */
export default function SectionDivider({ from = 'ivory', to = 'charcoal' }) {
  const bgMap = {
    ivory: 'var(--ivory, #F8F6F1)',
    'ivory-alt': 'var(--ivory-alt, #F0ECE5)',
    beige: 'var(--ivory-alt, #F0ECE5)',
    charcoal: 'var(--ivory-alt, #F0ECE5)',
    'charcoal-2': 'var(--champagne, #E9E1D5)',
  }

  const topColor = bgMap[from] || bgMap.ivory
  const bottomColor = bgMap[to] || bgMap.charcoal

  return (
    <div
      className="section-divider-curve"
      style={{
        backgroundColor: topColor,
        lineHeight: 0,
        position: 'relative',
        zIndex: 2,
        overflow: 'hidden',
        marginTop: '-1px',
        marginBottom: '-1px',
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        style={{ width: '100%', height: 'clamp(32px, 5vw, 68px)', display: 'block' }}
      >
        <path
          d="M0,24 C320,76 640,0 960,38 C1180,62 1340,34 1440,18 L1440,72 L0,72 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  )
}
