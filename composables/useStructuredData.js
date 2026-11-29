/**
 * Adds the JSON-LD of a page, with the details that are known about its story.
 */
export const useStructuredData = ({ story, settings, title, description, image }) => {
  const { t, locale } = useI18n()
  const { tr } = useTranslated()
  const localePath = useLocalePath()
  const route = useRoute()
  const { baseUrl } = useRuntimeConfig().public

  const absolute = path => `${baseUrl}${path}`.replace(/\/+$/, '')
  const page = story.content
  const url = absolute(route.path)
  const [brand, ...tagline] = settings.site_name.split(' - ')
  const organization = { '@id': `${baseUrl}/#organization` }
  const [year, section] = story.full_slug.split('/')

  const graph = [{
    '@type': 'Organization',
    ...organization,
    name: brand,
    alternateName: tagline.join(' - ') || undefined,
    url: baseUrl,
    logo: `${baseUrl}/favicons/web-app-manifest-512x512.png`,
    // Only profiles, not links to a video
    sameAs: settings.social_networks
      ?.map(network => network.url?.cached_url)
      .filter(link => link && !/youtube\.com\/watch|youtu\.be\//.test(link))
  }]

  const addBreadcrumbs = (parent) => {
    const items = [
      { name: brand, item: absolute(localePath('/')) },
      ...(parent ? [{ name: parent.name, item: absolute(localePath(parent.path)) }] : []),
      { name: title, item: url }
    ]
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, ...item }))
    })
  }

  const addHome = () => {
    graph.push({
      '@type': 'WebSite',
      '@id': `${baseUrl}/#website`,
      name: brand,
      url: baseUrl,
      inLanguage: LOCALES,
      publisher: organization
    })

    const edition = page.body?.find(blok => blok.component === 'HomeArtists')
    const dates = parseFestivalDates(edition?.dates)
    if (!dates || !edition.city) return

    graph.push({
      '@type': 'Festival',
      '@id': `${baseUrl}/#festival-${dates.year}`,
      name: `${brand} ${dates.year}`,
      description,
      url,
      image,
      startDate: dates.startDate,
      endDate: dates.endDate,
      location: {
        '@type': 'Place',
        name: edition.city,
        address: { '@type': 'PostalAddress', addressLocality: edition.city, addressCountry: 'ES' }
      },
      organizer: organization
    })
  }

  const addConcert = (concert, i) => {
    const startDate = concertStart(concert)
    const venue = concert.stage?.content?.venue?.[0]
    if (!startDate || !venue?.content) return

    // Other buttons may not be about tickets
    const hasTickets = concert.cta_url && (!concert.cta_label || /entrad/i.test(concert.cta_label))

    graph.push({
      '@type': 'MusicEvent',
      '@id': `${url}#concert-${i + 1}`,
      name: `${page.name} - ${brand} ${year}`,
      description,
      url,
      image,
      startDate,
      location: {
        '@type': 'Place',
        '@id': `${absolute(`/${venue.full_slug}`)}#venue`,
        name: tr(venue.content, 'name'),
        address: venue.content.address || undefined
      },
      performer: { '@id': `${url}#artist` },
      organizer: organization,
      offers: hasTickets ? { '@type': 'Offer', url: concert.cta_url } : undefined
    })
  }

  const addArtist = () => {
    const links = ['website', 'spotify', 'instagram', 'twitter', 'tiktok', 'facebook', 'youtube', 'soundcloud', 'bandcamp']
    graph.push({
      '@type': 'MusicGroup',
      '@id': `${url}#artist`,
      name: page.name,
      description,
      url,
      image,
      sameAs: links.map(link => page[link]).filter(link => /^https?:\/\//.test(link))
    })

    // Archived artists (e.g. artistes-arxviats) may not have performed
    if (section !== 'artistes') return addBreadcrumbs()

    addBreadcrumbs({ name: `${t('artists.title')} ${year}`, path: `/${year}/artistes` })
    ;[page, ...(page.extra_concerts || []).map(extra => extra.content)]
      .filter(Boolean)
      .forEach(addConcert)
  }

  const addPost = () => {
    graph.push({
      '@type': 'NewsArticle',
      '@id': `${url}#article`,
      mainEntityOfPage: url,
      headline: tr(page, 'title'),
      description,
      image,
      datePublished: madridDateTime(page.publish_date) || story.created_at,
      dateModified: story.published_at || undefined,
      inLanguage: locale.value,
      author: organization,
      publisher: organization
    })
    addBreadcrumbs({ name: t('news.title'), path: '/noticies' })
  }

  const addVenue = () => {
    graph.push({
      '@type': 'Place',
      '@id': `${absolute(`/${story.full_slug}`)}#venue`,
      name: tr(page, 'name'),
      url,
      image,
      address: page.address || undefined
    })
    addBreadcrumbs({ name: t('venue.title'), path: '/la-fira/espais' })
  }

  if (story.full_slug === 'home') addHome()
  else if (page.component === 'Artist') addArtist()
  else if (page.component === 'Post') addPost()
  else if (page.component === 'Venue') addVenue()
  else addBreadcrumbs()

  useHead({
    script: [{
      key: 'structured-data',
      type: 'application/ld+json',
      // Escaped so the content can't close the script tag
      innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
    }]
  })
}
