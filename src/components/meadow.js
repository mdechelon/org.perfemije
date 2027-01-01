import React from 'react'

import cornflower from '../images/cornflower.webp'
import sunflower from '../images/sunflower.webp'
import sunflowerSide from '../images/sunflower-side.webp'

// x and y mark the centre of the photo; the hill drawn afterwards hides the lower part
const Photo = ({ src, x, y, size }) => (
  <image href={src} x={x - size / 2} y={y - size / 2} width={size} height={size} />
)

// Smiling sun in the corner of the home page sky
export const Sun = () => (
  <svg className="sun" viewBox="-60 -60 120 120" aria-hidden="true">
    <g className="sun-rays" stroke="#ffc93c" strokeWidth="7" strokeLinecap="round">
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M0-43V-54" transform={`rotate(${i * 30})`} />
      ))}
    </g>
    <circle r="34" fill="#ffc93c" />
    <circle cx="-11" cy="-4" r="3.5" fill="#1d3a57" />
    <circle cx="11" cy="-4" r="3.5" fill="#1d3a57" />
    <path d="M-11 8q11 11 22 0" fill="none" stroke="#1d3a57" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
)

const rainbowColors = ['#ff6b6b', '#ff9f43', '#ffd93d', '#6bcb77', '#4dabf7', '#5c7cfa', '#b57edc']

// Stands on the golden edge; the hill hides its feet
export const Rainbow = () => (
  <svg className="rainbow" viewBox="0 0 150 90" aria-hidden="true">
    {rainbowColors.map((color, i) => {
      const r = 72 - i * 5.5
      return (
        <path key={color} d={`M${75 - r} 90V75a${r} ${r} 0 0 1 ${2 * r} 0V90`} fill="none" stroke={color} strokeWidth="6" />
      )
    })}
  </svg>
)

// Golden edge above the footer
export const FooterHills = () => (
  <svg className="footer-hills" viewBox="0 0 1440 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <path fill="#ffdb70" d="M0 70Q300 0 700 60T1440 40V118H0z" />
    <Photo src={sunflower} x={200} y={54} size={74} />
    <Photo src={cornflower} x={275} y={62} size={40} />
    <Photo src={cornflower} x={600} y={68} size={42} />
    <Photo src={sunflowerSide} x={670} y={60} size={72} />
    <Photo src={cornflower} x={790} y={80} size={40} />
    <Photo src={sunflower} x={1150} y={66} size={72} />
    <Photo src={cornflower} x={1225} y={74} size={42} />
    <path fill="#1a5580" d="M0 90Q400 50 800 92T1440 80V121H0z" />
  </svg>
)
