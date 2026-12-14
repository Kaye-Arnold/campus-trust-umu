import ReactMarkdown, { type Components } from "react-markdown";

/**
 * Release-notes renderer for GitHub-generated markdown
 * (`generate_release_notes: true` output: headings, lists, links, code).
 * Styled by the `.markdown-body` design system; links open in a new tab.
 */
const components: Components = {
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ),
};

export function ReleaseNotes({ body }: { body: string }) {
  return <ReactMarkdown components={components}>{body}</ReactMarkdown>;
}
