import React from "react"
import Link from "next/link"

type ComponentProps = {
  children?: React.ReactNode
  href?: string
  className?: string
  [key: string]: unknown
}

type MDXComponents = Record<string, React.ComponentType<ComponentProps>>

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="text-3xl font-bold tracking-tight text-foreground mt-10 mb-4 first:mt-0">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-2xl font-bold tracking-tight text-foreground mt-10 mb-4">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl font-semibold text-foreground mt-8 mb-3">
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="text-muted-foreground leading-relaxed mb-5">{children}</p>
    ),
    ul: ({ children }) => (
      <ul className="space-y-2 mb-6 ml-4">{children}</ul>
    ),
    ol: ({ children }) => (
      <ol className="space-y-2 mb-6 ml-4 list-decimal list-inside">{children}</ol>
    ),
    li: ({ children }) => (
      <li className="flex gap-2 text-muted-foreground leading-relaxed">
        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
        <span>{children}</span>
      </li>
    ),
    strong: ({ children }) => (
      <strong className="font-semibold text-foreground">{children}</strong>
    ),
    em: ({ children }) => (
      <em className="italic text-muted-foreground">{children}</em>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-primary/40 pl-6 py-1 my-6 italic text-muted-foreground bg-primary/5 rounded-r-lg">
        {children}
      </blockquote>
    ),
    code: ({ children }) => (
      <code className="px-1.5 py-0.5 rounded bg-secondary text-foreground text-sm font-mono">
        {children}
      </code>
    ),
    pre: ({ children }) => (
      <pre className="p-6 rounded-xl bg-card border border-border overflow-x-auto mb-6 text-sm font-mono text-muted-foreground">
        {children}
      </pre>
    ),
    hr: () => (
      <hr className="my-10 border-border/50" />
    ),
    a: ({ href, children }) => {
      const isExternal = href?.startsWith("http")
      if (isExternal) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline underline-offset-4"
          >
            {children}
          </a>
        )
      }
      return (
        <Link href={href ?? "/"} className="text-primary hover:underline underline-offset-4 font-medium">
          {children}
        </Link>
      )
    },
    ...components,
  }
}
