import { useEffect } from 'react'

const SITE_NAME = 'Moudel AI'
const SITE_URL = 'https://www.moudelai.com'

// TODO: change to the address you actually monitor.
const CONTACT_EMAIL = 'moudelai@gmail.com'

const DEFAULT_TITLE =
  'Moudel AI | Research Workspace for Papers and Ideas'

const DEFAULT_DESCRIPTION =
  'Moudel AI is a research workspace for exploring academic papers, organizing sources into collections, capturing research notes, and developing connected ideas.'

// TODO: add a 1200x630 PNG at public/og-image.png (a workspace screenshot works).
const DEFAULT_IMAGE = '/moudel-favicon.png'
const DEFAULT_IMAGE_ALT =
  'Moudel AI research workspace showing a research question, linked papers and a note'

function buildStructuredData(fullTitle, pageDescription, canonicalUrl) {
  const organization = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: new URL('/moudel-favicon.png', SITE_URL).href,
    email: CONTACT_EMAIL,
  }

  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    publisher: { '@id': `${SITE_URL}/#organization` },
  }

  const webPage = {
    '@type': 'WebPage',
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: fullTitle,
    description: pageDescription,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    inLanguage: 'en',
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [organization, website, webPage],
  }
}

export default function SEO({
  title,
  description,
  path = '/',
  noindex = false,
  image = DEFAULT_IMAGE,
  imageAlt = DEFAULT_IMAGE_ALT,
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

    function setJsonLd(data) {
      let element = document.head.querySelector(
        'script[data-seo="json-ld"]'
      )

      if (!element) {
        element = document.createElement('script')
        element.setAttribute('type', 'application/ld+json')
        element.setAttribute('data-seo', 'json-ld')
        document.head.appendChild(element)
      }

      element.textContent = JSON.stringify(data)
    }

    setMeta('name', 'description', pageDescription)

    setMeta(
      'name',
      'robots',
      noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1'
    )

    setLink('canonical', canonicalUrl)

    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', SITE_NAME)
    setMeta('property', 'og:locale', 'en_US')
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', pageDescription)
    setMeta('property', 'og:url', canonicalUrl)

    setMeta(
      'name',
      'twitter:card',
      imageUrl ? 'summary_large_image' : 'summary'
    )
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', pageDescription)

    if (imageUrl) {
      setMeta('property', 'og:image', imageUrl)
      setMeta('property', 'og:image:alt', imageAlt)
      setMeta('property', 'og:image:width', '1200')
      setMeta('property', 'og:image:height', '630')
      setMeta('name', 'twitter:image', imageUrl)
      setMeta('name', 'twitter:image:alt', imageAlt)
    }

    if (!noindex) {
      setJsonLd(buildStructuredData(fullTitle, pageDescription, canonicalUrl))
    }
  }, [title, description, path, noindex, image, imageAlt])

  return null
}