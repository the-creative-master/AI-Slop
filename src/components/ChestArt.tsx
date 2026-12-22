import { useId } from 'react'
import type { ChestId } from '../lib/chests'
import ChestIcon from './ChestIcon'

interface Props {
  id: ChestId
  color: string
  open: boolean
  slimed: boolean
}

export default function ChestArt({ id, color, open, slimed }: Props) {
  const uid = useId().replace(/:/g, '')
  return (
    <div className={`chest-art${open ? ' is-open' : ''}${slimed ? ' is-slimed' : ''}`} style={{ ['--c' as string]: color }}>
      <svg viewBox="0 0 200 180" aria-hidden="true">
        <defs>
          <radialGradient id={`glow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={color} stopOpacity="0.95" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`wood-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor="#1c1433" />
          </linearGradient>
          <linearGradient id={`gold-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff2b8" />
            <stop offset="45%" stopColor="#ffc94d" />
            <stop offset="100%" stopColor="#b7791f" />
          </linearGradient>
        </defs>

        <ellipse className="chest-halo" cx="100" cy="88" rx="96" ry="70" fill={`url(#glow-${uid})`} />

        <g className="chest-rays" fill={color}>
          <polygon points="72,86 20,0 56,0 88,86" opacity="0.28" />
          <polygon points="92,86 84,0 116,0 108,86" opacity="0.38" />
          <polygon points="112,86 144,0 180,0 128,86" opacity="0.28" />
        </g>

        {/* inside of the chest */}
        <rect x="32" y="72" width="136" height="22" rx="4" fill="#160f2b" />
        <ellipse className="chest-inner-light" cx="100" cy="86" rx="60" ry="10" fill="#fff6cf" />

        <g className="chest-lid">
          <path d="M28 86V64c0-22 30-32 72-32s72 10 72 32v22z" fill={`url(#wood-${uid})`} />
          <path d="M28 64c0-22 30-32 72-32s72 10 72 32" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="3" />
          <path d="M50 86V42M150 86V42" stroke={`url(#gold-${uid})`} strokeWidth="10" />
          <rect x="28" y="80" width="144" height="8" rx="3" fill={`url(#gold-${uid})`} />
        </g>

        <g className="chest-body">
          <path d="M30 90h140v66a10 10 0 01-10 10H40a10 10 0 01-10-10z" fill={`url(#wood-${uid})`} />
          <path d="M30 116h140M30 140h140" stroke="#000" strokeOpacity="0.22" strokeWidth="2" />
          <path d="M50 90v76M150 90v76" stroke={`url(#gold-${uid})`} strokeWidth="10" />
          <rect x="28" y="88" width="144" height="10" rx="3" fill={`url(#gold-${uid})`} />
          <rect x="84" y="92" width="32" height="34" rx="6" fill={`url(#gold-${uid})`} />
          <circle cx="100" cy="106" r="5" fill="#2a1d0b" />
          <path d="M100 108v9" stroke="#2a1d0b" strokeWidth="4" strokeLinecap="round" />
        </g>

        <g className="chest-slime" fill="#9be23a">
          <path d="M40 52c4-12 30-20 60-20s54 7 60 19c-6 2-9 0-13 4s-2 20-8 20-4-14-11-16-13 2-19 0-7-4-13-2-4 30-11 30-5-22-12-26-14 3-20 0-8-7-13-9z" />
          <circle cx="78" cy="96" r="4" />
          <circle cx="139" cy="80" r="3" />
          <ellipse cx="62" cy="44" rx="6" ry="3" fill="#dcff9e" />
        </g>
      </svg>
      <span className="chest-emblem">
        <ChestIcon id={id} size={28} />
      </span>
    </div>
  )
}
