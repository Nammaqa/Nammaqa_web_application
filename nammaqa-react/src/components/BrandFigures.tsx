import { useId } from 'react'

const paths = [
  'M20 2 Q23.5 2 27.5 6 Q31 9.5 31 13 Q31 16.5 27.5 20 Q23.5 24 20 24 Q16.5 24 12.5 20 Q9 16.5 9 13 Q9 9.5 12.5 6 Q16.5 2 20 2 Z',
  'M20 26 Q23 26 25 31 L33 47 Q35 51 31 51 L9 51 Q5 51 7 47 L15 31 Q17 26 20 26 Z',
]

function BrandFigures({ className }: BrandFiguresProps) {
  const clipId = `nqa-brand-${useId().replace(/:/g, '')}`

  return (
    <svg
      aria-hidden="true"
      className={className}
      focusable="false"
      viewBox="0 0 144 54"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="20" y="0" width="26" height="54" />
        </clipPath>
      </defs>
      <g fill="#e0a828">
        {paths.map((path) => <path key={path} d={path} />)}
      </g>
      <g transform="translate(52,0)">
        <g fill="#e0a828">
          {paths.map((path) => <path key={path} d={path} />)}
        </g>
        <g clipPath={`url(#${clipId})`} fill="#c00000">
          {paths.map((path) => <path key={path} d={path} />)}
        </g>
      </g>
      <g fill="#c00000" transform="translate(104,0)">
        {paths.map((path) => <path key={path} d={path} />)}
      </g>
    </svg>
  )
}

export default BrandFigures
interface BrandFiguresProps {
  className?: string
}

