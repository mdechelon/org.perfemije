import { documentToPlainTextString } from '@contentful/rich-text-plain-text-renderer'

import { getYoutubeEmbedUrl } from '../components/intro'

const MAX_LENGTH = 155

const plainText = (richText) =>
  richText?.raw
    ? documentToPlainTextString(JSON.parse(richText.raw))
        .replace(/\s+/g, ' ')
        .trim()
    : ''

const shorten = (text) =>
  text.length <= MAX_LENGTH
    ? text
    : `${text.slice(0, MAX_LENGTH).replace(/[\s,.;:–-]*\s\S*$/, '')}…`

// Title, description, image and video details that search engines and social
// networks show for a song, poem or article. `kind` is e.g. "Këngë".
export const postSeo = (post, kind) => {
  const title = post.title.trim()
  const intro = plainText(post.description)
  const body = plainText(post.body)

  // The introduction is often just the title, or the first lines of the lyrics
  const isTitle = (text) => text.toLowerCase() === title.toLowerCase()
  const lyricsStart = body.toLowerCase().indexOf(intro.slice(0, 25).toLowerCase())
  const text = (
    intro && !isTitle(intro) && lyricsStart >= 0
      ? [body.slice(lyricsStart)]
      : [intro, body]
  )
    .filter((part) => part && !isTitle(part))
    .join(' ')

  const description = shorten(
    text.length >= 50
      ? text
      : `${title} – ${kind.toLowerCase()} për fëmijë në shqip${
          post.videoUrl ? ', me video' : ''
        }. ${text}`.trim()
  )

  const image = post.heroImage?.resize?.src
    ? `https://www.perfemije.org${post.heroImage.resize.src}`
    : undefined

  return {
    title: `${title} – ${kind} për fëmijë`,
    description,
    image,
    schema:
      post.videoUrl && image
        ? {
            '@type': 'VideoObject',
            name: title,
            description,
            thumbnailUrl: [image],
            uploadDate: post.rawDate,
            ...(/youtube/i.test(post.videoUrl)
              ? { embedUrl: getYoutubeEmbedUrl(post.videoUrl) }
              : { contentUrl: post.videoUrl }),
            inLanguage: 'sq',
          }
        : undefined,
  }
}
