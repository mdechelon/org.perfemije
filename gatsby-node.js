const path = require('path')

// Contentful has the site's main title as "Vjersha Shqiptare Per Femije".
// This can be removed once the title is corrected there.
exports.createResolvers = ({ createResolvers }) => {
  createResolvers({
    ContentfulPerson: {
      name: {
        resolve: (source) => source.name?.replace('Per Femije', 'Për Fëmijë'),
      },
    },
  })
}

exports.createPages = async ({ graphql, actions, reporter }) => {
  const { createPage } = actions

  // Define a template for artikuj post
  const artikujPost = path.resolve('./src/templates/artikuj-post.js')

  const resultArtikuj = await graphql(
    `
      {
        allContentfulArtikuj (sort: { publishDate: DESC }) {
          nodes {
            title
            slug
          }
        }
      }
    `
  )

  if (resultArtikuj.errors) {
    reporter.panicOnBuild(
      `There was an error loading your Contentful artikuj posts`,
      resultArtikuj.errors
    )
    return
  }

  const artikujat = resultArtikuj.data.allContentfulArtikuj.nodes

  if (artikujat.length > 0) {
    artikujat.forEach((post, index) => {
      const previousPostSlug = index === 0 ? null : artikujat[index - 1].slug
      const nextPostSlug =
        index === artikujat.length - 1 ? null : artikujat[index + 1].slug

      createPage({
        path: `/artikuj/${post.slug}/`,
        component: artikujPost,
        context: {
          slug: post.slug,
          previousPostSlug,
          nextPostSlug,
        },
      })
    })
  }

  // Define a template for blog post
  const vjershaPost = path.resolve('./src/templates/vjersha-post.js')

  const result = await graphql(
    `
      {
        allContentfulVjersha (sort: { publishDate: DESC }) {
          nodes {
            title
            slug
          }
        }
      }
    `
  )

  if (result.errors) {
    reporter.panicOnBuild(
      `There was an error loading your Contentful posts`,
      result.errors
    )
    return
  }

  const vjershat = result.data.allContentfulVjersha.nodes

  // Define a template for blog post
      const blogPost = path.resolve('./src/templates/blog-post.js')

      const resultBlog = await graphql(
        `
          {
            allContentfulBlogPost(sort: { publishDate: DESC }){
              nodes {
                title
                slug
              }
            }
          }
        `
      )

      if (resultBlog.errors) {
        reporter.panicOnBuild(
          `There was an error loading your Contentful posts`,
          resultBlog.errors
        )
        return
      }

  const posts = resultBlog.data.allContentfulBlogPost.nodes

  // Create blog posts pages
  // But only if there's at least one blog post found in Contentful
  // `context` is available in the template as a prop and as a variable in GraphQL

  if (vjershat.length > 0) {
    vjershat.forEach((post, index) => {
      const previousPostSlug = index === 0 ? null : vjershat[index - 1].slug
      const nextPostSlug =
        index === vjershat.length - 1 ? null : vjershat[index + 1].slug

      createPage({
        path: `/vjersha/${post.slug}/`,
        component: vjershaPost,
        context: {
          slug: post.slug,
          previousPostSlug,
          nextPostSlug,
        },
      })
    })
  }



    // Create blog posts pages
    // But only if there's at least one blog post found in Contentful
    // `context` is available in the template as a prop and as a variable in GraphQL

    if (posts.length > 0) {
      posts.forEach((post, index) => {
        const previousPostSlug = index === 0 ? null : posts[index - 1].slug
        const nextPostSlug =
          index === posts.length - 1 ? null : posts[index + 1].slug

        createPage({
          path: `/kenge/${post.slug}/`,
          component: blogPost,
          context: {
            slug: post.slug,
            previousPostSlug,
            nextPostSlug,
          },
        })
      })
    }
}
