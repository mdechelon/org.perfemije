import React from 'react'

import { Helmet } from 'react-helmet'

import './variables.css'
import './global.css'
import './index.css'
import Seo from './seo'
import Navigation from './navigation'
import Footer from './footer'
import { FooterHills, Rainbow } from './meadow'

class Template extends React.Component {
  render() {
    const { children } = this.props

    return (
      <div className="App" id="outer-container">

        <Helmet>
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:ital,wght@0,400..800;1,400..800&display=swap"
          />
        </Helmet>
        <Seo />
        <Navigation />
       <main id="page-wrap">{children}</main>
        <div className="footer-edge">
          <Rainbow />
          <FooterHills />
        </div>
        <Footer />
      </div>
    )
  }
}

export default Template
