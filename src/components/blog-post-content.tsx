'use client'

import { useMDXComponent } from 'next-contentlayer2/hooks'
import { Post } from 'contentlayer/generated'

interface BlogPostContentProps {
  post: Post
}

export function BlogPostContent({ post }: BlogPostContentProps) {
  const MDXContent = useMDXComponent(post.body.code)

  return (
    <div className="prose prose-lg max-w-none dark:prose-invert">
      <MDXContent />
    </div>
  )
}
