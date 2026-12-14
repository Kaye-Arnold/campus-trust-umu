import ReactMarkdown, { type Components } from "react-markdown";

/**
 * Release-notes renderer for GitHub-generated markdown
 * (`generate_release_notes: true` output: headings, lists, links, code).
 * Styled with the portal's brand tokens; links open in a new tab.
 */
const components: Components = {
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-primary underline underline-offset-2 transition-colors duration-150 hover:text-primary-dark"
    >
      {children}
    </a>
  ),
  p: ({ children }) => (
    <p className="mt-3 text-sm leading-relaxed text-ink-secondary first:mt-0">
      {children}
    </p>
  ),
  h1: ({ children }) => (
    <h3 className="mt-5 text-base font-bold text-ink first:mt-0">
      {children}
    </h3>
  ),
  h2: ({ children }) => (
    <h3 className="mt-5 text-base font-bold text-ink first:mt-0">
      {children}
    </h3>
  ),
  h3: ({ children }) => (
    <h4 className="mt-4 text-sm font-bold text-ink first:mt-0">
      {children}
    </h4>
  ),
  ul: ({ children }) => (
    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-secondary">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-ink-secondary">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,
  strong: ({ children }) => (
    <strong className="font-semibold text-ink">{children}</strong>
  ),
  em: ({ children }) => <em className="italic">{children}</em>,
  code: ({ children }) => (
    <code className="rounded bg-bg-primary px-1.5 py-0.5 font-mono text-[0.8em] text-featured">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="mt-3 overflow-x-auto rounded-xl border border-line bg-bg-primary p-4 text-xs">
      {children}
    </pre>
  ),
  blockquote: ({ children }) => (
    <blockquote className="mt-3 border-l-2 border-primary pl-4 text-sm leading-relaxed text-ink-secondary italic">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-5 border-line" />,
  table: ({ children }) => (
    <div className="mt-3 overflow-x-auto">
      <table className="w-full text-left text-sm">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border-b border-line px-3 py-2 font-semibold text-ink">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border-b border-line/60 px-3 py-2 text-ink-secondary">
      {children}
    </td>
  ),
};

export function ReleaseNotes({ body }: { body: string }) {
  return (
    <div className="md">
      <ReactMarkdown components={components}>{body}</ReactMarkdown>
    </div>
  );
}
