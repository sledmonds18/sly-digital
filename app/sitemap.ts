
    import type { MetadataRoute } from 'next'

    export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
        url: 'https://sly-digital.vercel.app/',
        changeFrequency: 'weekly',
        priority: 1,
        },
        {
        url: 'https://sly-digital.vercel.app/about',
        changeFrequency: 'monthly',
        priority: 0.8,
        },
    ]
    }
