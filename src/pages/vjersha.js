import React from 'react'
import { graphql } from 'gatsby'
import get from 'lodash/get'

import Seo from '../components/seo'
import Layout from '../components/layout'
import ArticlePreview from '../components/article-preview'

class VjershaIndex extends React.Component {
  render() {
    const posts = get(this, 'props.data.allContentfulVjersha.nodes')
    return (
      <Layout location={this.props.location}>
        <Seo
          title="Vjersha për fëmijë në shqip"
          description="Vjersha për fëmijë në shqip nga folklori shqiptar. Vjersha të bukura për t'i lexuar së bashku dhe për t'i mësuar përmendësh."
        />
        <div>
        <ArticlePreview posts={posts} linkName="/vjersha" />
        </div>
      </Layout>
    )
  }
}

export default VjershaIndex

export const pageQuery = graphql`
  query BlogIndexQuery {
    allContentfulVjersha(sort: { publishDate: DESC }) {
      nodes {
        title
        slug
        publishDate(formatString: "D MMMM YYYY", locale: "sq")
        heroImage {
          gatsbyImage(
            layout: FULL_WIDTH
            placeholder: BLURRED
            width: 424
            height: 212
          )
        }
        description {
          raw
        }
      }
    }
  }
`
