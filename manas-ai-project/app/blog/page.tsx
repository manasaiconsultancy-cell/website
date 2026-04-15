import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Clock, Tag } from "lucide-react"
import { PageLayout } from "@/components/page-layout"
import { getAllPosts } from "@/lib/blog"
import { SITE_CONFIG } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Blog — AI Insights for Local Business",
  description:
    "Practical perspectives on AI automation, operations, and marketing for small businesses in the Pacific Northwest.",
  alternates: { canonical: `${SITE_CONFIG.url}/blog` },
  openGraph: {
    title: "AI Insights Blog | Manas AI Consulting",
    description: "Practical AI insights for local business owners.",
    url: `${SITE_CONFIG.url}/blog`,
  },
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <PageLayout>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Header */}
        <div className="mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
            Insights
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
            AI for Local Business
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Practical perspectives on AI automation, marketing, and operations — written for business owners in the Pacific Northwest.
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="p-12 rounded-3xl border border-border bg-card text-center">
            <p className="text-muted-foreground mb-4">Articles coming soon.</p>
            <Link
              href="/#contact"
              className="text-sm text-primary hover:underline"
            >
              Get notified when we publish →
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {posts.map((post, i) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block p-8 rounded-3xl bg-card border border-border hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary">
                    <Tag className="h-3 w-3" />
                    {post.category}
                  </span>
                  {i === 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                      Latest
                    </span>
                  )}
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-200">
                  {post.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {post.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{formatDate(post.date)}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <span className="flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                    Read
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="mt-16 p-8 rounded-3xl border border-primary/20 bg-primary/5 text-center">
          <h2 className="text-xl font-bold text-foreground mb-2">
            Want AI insights specific to your business?
          </h2>
          <p className="text-muted-foreground mb-6">
            Book a free 30-minute audit and we&apos;ll show you exactly where automation can save you time.
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
          >
            Book Free AI Audit <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </PageLayout>
  )
}
