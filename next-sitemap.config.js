/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  exclude: ['/admin/*'],
  additionalPaths: async (config) => {
    const result = []

    // Add blog posts to sitemap
    try {
      const { allPosts } = await import('./.contentlayer/generated/Post/_index.json')
      allPosts.forEach((post) => {
        result.push({
          loc: `/blog/${post.slug}`,
          lastmod: post.date,
          changefreq: 'weekly',
          priority: 0.7,
        })
      })
    } catch (error) {
      console.log('No blog posts found for sitemap')
    }

    return result
  },
}
