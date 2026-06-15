'use client'

import { useEffect } from 'react'
import { seoApi } from '@/lib/api'

/**
 * Client-side SEO updater for pages that need dynamic meta from the backend.
 * For server components use generateMetadata() instead.
 *
 * Usage:
 *   useDynamicSeo('home')
 *   useDynamicSeo('about')
 */
export function useDynamicSeo(page: string) {
  useEffect(() => {
    seoApi.getPage(page)
      .then((res: any) => {
        const seo = res?.data
        if (!seo) return

        // Title
        if (seo.title) document.title = seo.title

        // Helper to upsert a <meta> tag
        const setMeta = (attr: string, value: string, content: string) => {
          let el = document.querySelector(`meta[${attr}="${value}"]`) as HTMLMetaElement | null
          if (!el) {
            el = document.createElement('meta')
            el.setAttribute(attr, value)
            document.head.appendChild(el)
          }
          el.setAttribute('content', content)
        }

        if (seo.description) {
          setMeta('name', 'description', seo.description)
          setMeta('property', 'og:description', seo.description)
        }
        if (seo.keywords) {
          setMeta('name', 'keywords', seo.keywords)
        }
        if (seo.title) {
          setMeta('property', 'og:title', seo.title)
        }
        if (seo.og_image) {
          setMeta('property', 'og:image', seo.og_image)
        }
      })
      .catch(() => {/* silently fail — static metadata is fallback */})
  }, [page])
}
