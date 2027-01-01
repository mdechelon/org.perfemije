import React from 'react'
import { graphql } from 'gatsby'
import get from 'lodash/get'

import Seo from '../components/seo'
import Layout from '../components/layout'
import ArticlePreview from '../components/article-preview'

class KengeIndex extends React.Component {
  render() {
    const posts = get(this, 'props.data.allContentfulBlogPost.nodes')
    return (
      <Layout location={this.props.location}>
        <Seo
          title="Këngë për fëmijë në shqip"
          description="Këngë për fëmijë në shqip, me video dhe tekst. Dëgjoni dhe këndoni së bashku këngë të bukura shqipe për fëmijë."
        />
        <div>
        <ArticlePreview posts={posts} linkName="/kenge" />
        </div>
      </Layout>
    )
  }
}

export default KengeIndex

export const pageQuery = graphql`
  query BlogIndexQuery {
    allContentfulBlogPost(sort: { publishDate: DESC }) {
      nodes {
        title
        slug
        publishDate(formatString: "D MMMM YYYY", locale: "sq")
        tags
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
