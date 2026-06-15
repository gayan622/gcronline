// src/app/sitemap.ts
import { MetadataRoute } from 'next'
import { blogApi } from '@/lib/api'

// 1. Define a specific interface for your project/blog post
interface Project {
  slug: string;
  updated_at: string;
}

// 2. Define the expected API response structure
interface ApiResponse {
  data?: Project[];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gayan622.online'

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl,           lastModified: new Date(), changeFrequency: 'monthly',  priority: 1.0 },
    { url: `${baseUrl}/about`,   lastModified: new Date(), changeFrequency: 'monthly',  priority: 0.8 },
    { url: `${baseUrl}/blog`,    lastModified: new Date(), changeFrequency: 'weekly',   priority: 0.9 },
    { url: `${baseUrl}/shop`,    lastModified: new Date(), changeFrequency: 'weekly',   priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: 'yearly',   priority: 0.6 },
  ]

  // Dynamic project pages
  let projectPages: MetadataRoute.Sitemap = []
  
  try {
    // 3. Type the response from the API
    const res = await blogApi.getAll({ per_page: 100 }) as ApiResponse;
    const projects = res?.data || [];
    
    projectPages = projects.map((p: Project) => ({
      url:             `${baseUrl}/blog/${p.slug}`,
      lastModified:    new Date(p.updated_at),
      changeFrequency: 'monthly',
      priority:        0.7,
    }))
  } catch (error) {
    console.error("Sitemap generation error:", error);
    // API not available at build time — that's OK
  }

  return [...staticPages, ...projectPages]
}