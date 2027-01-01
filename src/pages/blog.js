import React from 'react'
import { Link } from 'gatsby'

import Seo from '../components/seo'
import Layout from '../components/layout'

// The songs used to be listed here too. They now live only at /kenge/.
const BlogIndex = () => (
  <Layout>
    <Seo
      title="Këngë për fëmijë"
      path="/kenge/"
      meta={[{ 'http-equiv': 'refresh', content: '0; url=/kenge/' }]}
    />
    <p style={{ padding: '48px 24px', textAlign: 'center' }}>
      <Link to="/kenge/">Këngë për fëmijë →</Link>
    </p>
  </Layout>
)

export default BlogIndex
