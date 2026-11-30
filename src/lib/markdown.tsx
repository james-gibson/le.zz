import type { ReactNode } from 'react'
import type { Components } from 'react-markdown'
import { slugify } from './content'

/**
 * The text a heading actually reads. `children` can be a string, an array, or a
 * <code>/<em> element; `String(children)` on an element is "[object Object]",
 * which is how two code headings once shared one anchor ("object-object").
 */
function textOf(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (typeof node === 'object' && 'props' in node) {
    return textOf((node as { props: { children?: ReactNode } }).props.children)
  }
  return ''
}

/**
 * Markdown -> site. The article uses the same tokens as the chrome, so a page
 * cannot drift from the frame around it. Links are mount-prefixed here because
 * authors write root-absolute paths ("/docs/seed"), which is how a site reads.
 */
export const markdownComponents: Components = {
  h2: ({ node: _node, children, ...props }) => (
    <h2
      id={slugify(textOf(children))}
      className="mt-12 mb-4 scroll-mt-28 border-l-2 border-primary/70 pl-4 font-display text-2xl font-semibold tracking-[0.02em] text-foreground"
      {...props}
    >
      {children}
    </h2>
  ),
  h3: ({ node: _node, children, ...props }) => (
    <h3
      id={slugify(textOf(children))}
      className="mt-8 mb-3 scroll-mt-28 font-display text-lg font-semibold tracking-[0.04em] text-foreground"
      {...props}
    >
      {children}
    </h3>
  ),
  p: ({ node: _node, ...props }) => (
    <p
      className="my-4 leading-7 text-foreground/75 [&_strong]:font-semibold [&_strong]:text-foreground"
      {...props}
    />
  ),
  a: ({ node: _node, href, ...props }) => {
    const external = !!href && (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('//'))
    const to =
      !external && href?.startsWith('/')
        ? `${import.meta.env.BASE_URL.replace(/\/$/, '')}${href}`
        : href
    return (
      <a
        href={to}
        {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
        className="text-primary underline decoration-primary/35 underline-offset-4 transition-colors hover:decoration-primary"
        {...props}
      />
    )
  },
  ul: ({ node: _node, ...props }) => (
    <ul className="my-4 list-disc space-y-2 pl-6 text-foreground/75 marker:text-primary/70" {...props} />
  ),
  ol: ({ node: _node, ...props }) => (
    <ol className="my-4 list-decimal space-y-2 pl-6 text-foreground/75 marker:text-primary/70" {...props} />
  ),
  li: ({ node: _node, ...props }) => <li className="leading-7 [&>p]:my-0" {...props} />,
  strong: ({ node: _node, ...props }) => (
    <strong className="font-semibold text-foreground" {...props} />
  ),
  em: ({ node: _node, ...props }) => <em className="text-foreground/90" {...props} />,
  hr: () => <hr className="my-10 border-border/60" />,
  blockquote: ({ node: _node, ...props }) => (
    <blockquote
      className="my-6 border-l-2 border-secondary/70 bg-card/60 py-1 pr-4 pl-5 text-foreground/75 italic [&_p]:my-3"
      {...props}
    />
  ),
  table: ({ node: _node, ...props }) => (
    <div className="my-6 overflow-x-auto border border-border/70">
      <table className="w-full border-collapse text-left text-sm" {...props} />
    </div>
  ),
  thead: ({ node: _node, ...props }) => (
    <thead className="bg-primary/10 text-foreground" {...props} />
  ),
  th: ({ node: _node, ...props }) => (
    <th
      className="border-b border-border/70 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.12em]"
      {...props}
    />
  ),
  td: ({ node: _node, ...props }) => (
    <td className="border-b border-border/40 px-4 py-3 align-top text-foreground/70" {...props} />
  ),
  code: ({ node: _node, className, children, ...props }) => {
    const isBlock = typeof className === 'string' && className.includes('language-')
    if (isBlock) {
      return (
        <code className="font-mono text-[13px] leading-6 text-foreground/90" {...props}>
          {children}
        </code>
      )
    }
    return (
      <code
        className="border border-border/60 bg-card px-1.5 py-0.5 font-mono text-[0.85em] text-primary"
        {...props}
      >
        {children}
      </code>
    )
  },
  pre: ({ node: _node, ...props }) => (
    <pre
      className="my-5 overflow-x-auto border border-border/70 bg-[#05080d] p-4 shadow-[inset_0_1px_0_rgba(79,240,255,0.08)]"
      {...props}
    />
  ),
  img: ({ node: _node, alt, ...props }) => (
    <img
      alt={alt ?? ''}
      loading="lazy"
      className="my-6 w-full border border-border/70"
      {...props}
    />
  ),
}
