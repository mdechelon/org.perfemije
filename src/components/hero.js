import React from 'react'
import { renderRichText } from 'gatsby-source-contentful/rich-text'

import { Sun } from './meadow'
import lightVideo from '../images/dallandyshe-light.mp4'


const Hero = ({ image, title, content }) => (
<>
 <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"></link>

<section id="hero" className="hero">

  {image?.file?.url && (
    <video className="hero-video" autoPlay loop muted playsInline aria-hidden="true">
      <source type="video/mp4" src={lightVideo} />
      {/* Full-size original in Contentful, used if the light copy fails */}
      <source type="video/mp4" src={image.file.url} />
    </video>
  )}
  <Sun />
  <h1>{title}</h1>


  {content && (
              <h3>{renderRichText(content)}</h3>)}
  <div className="hero-buttons"><a className="btnHero" href="misioni/">Misioni</a><a className="btnHero" href="dhuro/">Dhuro</a></div>
</section>
</>
)

export default Hero
