import React from 'react'
import { Link } from 'gatsby'
import { GatsbyImage } from 'gatsby-plugin-image'
import { renderRichText } from 'gatsby-source-contentful/rich-text'

import Tags from './tags'
import sunflower from '../images/sunflower.webp'
import swallows from '../images/swallows.webp'
import swallowsPair from '../images/swallows-pair.webp'
import * as styles from './article-preview.module.css'

const sectionNames = {
  '/kenge': 'Këngë',
  '/vjersha': 'Vjersha',
  '/artikuj': 'Artikuj',
}

// Photo next to the section title
const decorations = {
  '/vjersha': swallowsPair,
  '/artikuj': sunflower,
}

const ArticlePreview = ({ posts, linkName, esIndex }) => {
  if (!posts) return null
  if (!Array.isArray(posts)) return null

  return (
   <section id="chapters" className={`about section-${linkName ? linkName.substring(1) : "all"}`}>
   <div className={styles.h2}> <h2>{sectionNames[linkName] || ""} për fëmijë {esIndex ? "- Të Fundit" : "- Lista e plotë" } </h2> {esIndex && <Link to={`${linkName}`} > shiko të gjitha →</Link> }<img className={`${styles.decoration} ${linkName === '/artikuj' ? styles.flower : ''}`} src={decorations[linkName] || swallows} alt="" /></div>
      <ul className={styles.articleList}>
        {posts.map((post) => {
          return (
            <li key={post.slug} className={styles.card}>
              <Link to={`${linkName}/${post.slug}`} className={styles.link}>
                <GatsbyImage alt="" image={post.heroImage.gatsbyImage} />
               <h2 className={styles.title}> {post.title}</h2>
              </Link>
              <div className={styles.description}>
                {post.description?.raw && renderRichText(post.description)}
              </div>
              <div className={styles.meta}>
                <small className="meta">{post.publishDate?.toLowerCase()}</small>
                <Tags tags={post.tags} />
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default ArticlePreview
