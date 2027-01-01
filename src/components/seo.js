import * as React from 'react'
import { Helmet } from 'react-helmet'
import { useStaticQuery, graphql } from 'gatsby'
import { useLocation } from '@gatsbyjs/reach-router'

const Seo = ({
  description,
  lang = 'sq',
  meta = [],
  title,
  image,
  path,
  schema,
}) => {
  const { site } = useStaticQuery(
    graphql`
      query {
        site {
          siteMetadata {
            siteUrl
            siteName
            title
            description
          }
        }
      }
    `
  )
  const { pathname } = useLocation()

  const { siteName } = site.siteMetadata
  const metaDescription = description || site.siteMetadata.description
  const metaTitle = title || site.siteMetadata.title
  // The one address search engines should list for this page
  const url = new URL(
    (path || pathname).replace(/\/*$/, '/'),
    site.siteMetadata.siteUrl
  ).href

  return (
    <Helmet
      htmlAttributes={{
        lang,
      }}
      title={title}
      defaultTitle={site.siteMetadata.title}
      titleTemplate={`%s | ${siteName}`}
      link={[{ rel: 'canonical', href: url }]}
      meta={[
        { name: 'description', content: metaDescription },
        { name: 'image', content: image },
        { property: 'og:title', content: metaTitle },
        { property: 'og:description', content: metaDescription },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: url },
        { property: 'og:site_name', content: siteName },
        { property: 'og:locale', content: 'sq_AL' },
        { property: 'og:image', content: image },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: metaTitle },
        { name: 'twitter:description', content: metaDescription },
      ]
        .filter(({ content }) => content)
        .concat(meta)}
    >
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            ...schema,
          }).replace(/</g, '\\u003c')}
        </script>
      )}
    </Helmet>
  )
}

export default Seo
