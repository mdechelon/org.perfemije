import React from 'react'
import { graphql } from 'gatsby'
import get from 'lodash/get'

import Seo from '../components/seo'
import Layout from '../components/layout'
import Hero from '../components/hero'
import Misioni from '../components/misioni'
import ArticlePreview from '../components/article-preview'

class RootIndex extends React.Component {
  render() {
    const vjersha = get(this, 'props.data.allContentfulVjersha.nodes')
    const posts = get(this, 'props.data.allContentfulBlogPost.nodes')
    const artikuj = get(this, 'props.data.allContentfulArtikuj.nodes')
    const tetePosts = posts.slice(0, 8)
    const teteVjersha = vjersha.slice(0, 8)
    const teteArtikuj = artikuj.slice(0, 8)
    const [author] = get(this, 'props.data.allContentfulPerson.nodes')
    const [mission] = get(this, 'props.data.allContentfulSection.nodes')

    return (
      <Layout location={this.props.location}>
        <Seo
          schema={{
            '@type': 'WebSite',
            name: 'Për Fëmijë',
            alternateName: 'PerFemije.org',
            url: 'https://www.perfemije.org/',
            inLanguage: 'sq',
          }}
        />
        <Hero
          image={author.image}
          title={author.name}
          content={author.shortBio}
        />
        <div>
        <ArticlePreview posts={tetePosts} linkName="/kenge" esIndex="1"/>

        <ArticlePreview posts={teteVjersha} linkName="/vjersha" esIndex="1" />

        <ArticlePreview posts={teteArtikuj} linkName="/artikuj" esIndex="1" />

        <section id="mbeshtet" className="about">

        </section>
        </div>
      </Layout>
    )
  }
}

export default RootIndex

export const pageQuery = graphql`
  query HomeQuery {
    allContentfulVjersha(sort: { publishDate: DESC }) {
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
     allContentfulBlogPost(sort: { publishDate: DESC })  {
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
    allContentfulArtikuj(sort: { publishDate: DESC }) {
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
    allContentfulPerson(
      filter: { contentful_id: { eq: "1HjrIWhJ1Lqrbrjg87Ea7a" } }
    ) {
      nodes {
        name
        shortBio {
          raw
        }
        title
        image {
            file {
            url }
        }
      }
    }
    allContentfulSection(
              filter: { contentful_id: { eq: "gWm2CxtzMO2dVB5WarYH3" } }
            ) {
      nodes {
        title
        description {
          raw
        }
        image{
          gatsbyImage(layout: FULL_WIDTH
                                  placeholder: BLURRED
                                  width: 100
                                  height: 400)
        }
      }
    }
  }
`
