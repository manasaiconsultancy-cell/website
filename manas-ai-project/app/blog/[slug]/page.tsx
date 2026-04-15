import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { MDXRemote } from "next-mdx-remote/rsc"
import { ArrowLeft, Clock, Tag, ArrowRight } from "lucide-react"
import { PageLayout } from "@/components/page-layout"
import { getAllPosts, getPostBySlug } from "@/lib/blog"
import { useMDXComponents } from "@/components/mdx-components"
import { SITE_CONFIG } from "@/lib/site-config"

export const dynamic = "force-static"

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  try {
    const post = getPostBySlug(slug)
    return {
      title: post.title,
      description: post.description,
      alternates: { canonical: `${SITE_CONFIG.url}/blog/${slug}` },
      openGraph: {
        title: post.title,
        description: post.description,
        url: `${SITE_CONFIG.url}/blog/${slug}`,
      },
    }
  } catch {
    return {}
  }
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params

  let post
  try {
    post = getPostBySlug(slug)
  } catch {
    notFound()
  }

  const components = useMDXComponents({})

  return (
    <PageLayout>
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
        >
          <ArrowLeft className="h-4 w-4" />
          All articles
        </Link>

        {/* Post header */}
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary">
              <Tag className="h-3 w-3" />
              {post.category}
            </span>
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight mb-6">
            {post.title}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            {post.description}
          </p>
          <div className="flex items-center gap-3 pt-6 border-t border-border/50">
            <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-sm font-bold text-primary">M</span>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Manas AI Consulting</p>
              <p className="text-sm text-muted-foreground">{formatDate(post.date)}</p>
            </div>
          </div>
        </header>

        {/* MDX Content */}
        <div className="prose-custom">
          <MDXRemote source={post.content} components={components} />
        </div>

        {/* Post footer CTA */}
        <div className="mt-16 p-8 rounded-3xl border border-primary/20 bg-primary/5">
          <h2 className="text-xl font-bold text-foreground mb-2">
            Ready to automate your business?
          </h2>
          <p className="text-muted-foreground mb-6">
            Book a free 30-minute AI audit. We&apos;ll identify your top automation opportunities and give you a clear roadmap.
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
          >
            Book Free AI Audit <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </article>
    </PageLayout>
  )
}
