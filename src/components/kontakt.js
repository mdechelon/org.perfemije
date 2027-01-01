import React from 'react'
import { GatsbyImage } from 'gatsby-plugin-image'
import { renderRichText } from 'gatsby-source-contentful/rich-text'

import ContactForm from './contact-form'

const Kontakt = ({ title, description }) => (

 <section id="misioni" className="about">
 <div className="goside">
 <ul className="grid">
  <li class="large" alt=""><h1>{title}</h1>
           <p>{renderRichText(description)}</p></li>
  <li className="large"><ContactForm /></li>
 </ul>
 </div>
 </section>

)

export default Kontakt