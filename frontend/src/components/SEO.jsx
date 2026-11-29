
import { useEffect } from 'react'

const SITE_NAME = 'Moudel AI'
const SITE_URL = 'https://www.moudelai.com'

const DEFAULT_TITLE =
  'Moudel AI | Research Workspace for Papers and Ideas'

const DEFAULT_DESCRIPTION =
  'Moudel AI is a research workspace for exploring academic papers, organizing sources into collections, capturing research notes, and developing connected ideas.'

const DEFAULT_IMAGE = '/moudel-favicon.png'

export default function SEO({
  title,
  description,
  path = '/',
  noindex = false,
  image = DEFAULT_IMAGE,
}) {
  useEffect(() => {
    const fullTitle = title
      ? title.includes(SITE_NAME)
        ? title
        : `${title} | ${SITE_NAME}`
      : DEFAULT_TITLE

    const pageDescription = description || DEFAULT_DESCRIPTION

    const canonicalUrl = new URL(path, SITE_URL).href
    const imageUrl = image ? new URL(image, SITE_URL).href : null

    document.documentElement.lang = 'en'
    document.title = fullTitle

    function setMeta(attribute, key, content) {
      let element = document.head.querySelector(
        `meta[${attribute}="${key}"]`
      )

      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, key)
        document.head.appendChild(element)
      }

      element.setAttribute('content', content)
    }

    function setLink(rel, href) {
      let element = document.head.querySelector(
        `link[rel="${rel}"]`
      )

      if (!element) {
        element = document.createElement('link')
        element.setAttribute('rel', rel)
        document.head.appendChild(element)
      }

      element.setAttribute('href', href)
    }

    setMeta('name', 'description', pageDescription)

    setMeta(
      'name',
      'robots',
      noindex ? 'noindex, nofollow' : 'index, follow'
    )

    setLink('canonical', canonicalUrl)

    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', SITE_NAME)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', pageDescription)
    setMeta('property', 'og:url', canonicalUrl)

    setMeta('name', 'twitter:card', 'summary')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', pageDescription)

    if (imageUrl) {
      setMeta('property', 'og:image', imageUrl)
      setMeta('name', 'twitter:image', imageUrl)
    }
  }, [title, description, path, noindex, image])

  return null
}
