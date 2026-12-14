// Server component: Markdown and syntax highlighting are rendered on the server,
// so the browser only downloads the small copy button.
import { cloneElement, isValidElement, type ComponentProps, type ReactElement } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import bash from "react-syntax-highlighter/dist/esm/languages/prism/bash";
import css from "react-syntax-highlighter/dist/esm/languages/prism/css";
import javascript from "react-syntax-highlighter/dist/esm/languages/prism/javascript";
import json from "react-syntax-highlighter/dist/esm/languages/prism/json";
import jsx from "react-syntax-highlighter/dist/esm/languages/prism/jsx";
import python from "react-syntax-highlighter/dist/esm/languages/prism/python";
import sql from "react-syntax-highlighter/dist/esm/languages/prism/sql";
import tsx from "react-syntax-highlighter/dist/esm/languages/prism/tsx";
import typescript from "react-syntax-highlighter/dist/esm/languages/prism/typescript";
import { CopyButton } from "./copy-button";

// Only the languages the blog uses; unknown languages render as plain text.
const languages = { bash, sh: bash, shell: bash, css, javascript, js: javascript, json, jsx, python, py: python, sql, tsx, typescript, ts: typescript };
for (const [name, grammar] of Object.entries(languages)) SyntaxHighlighter.registerLanguage(name, grammar);

type CodeProps = ComponentProps<"code"> & { node?: unknown; "data-block"?: boolean };

function Code({ node: _node, className, children, "data-block": block, ...props }: CodeProps) {
  const language = /language-(\w+)/.exec(className || "")?.[1];
  const text = String(children).replace(/\n$/, "");

  // Inline code is any code that is not inside a fenced <pre> block.
  if (!block) {
    return (
      <code className="border border-rule bg-stone px-1.5 py-0.5 font-mono text-sm text-bone before:content-none after:content-none" {...props}>
        {children}
      </code>
    );
  }

  return (
    <div className="not-prose my-8 overflow-hidden border border-rule bg-[#111]">
      <div className="flex items-center justify-between border-b border-rule bg-stone pl-4">
        <span className="label text-ash">{language ?? "text"}</span>
        <CopyButton text={text} />
      </div>
      <div className="overflow-x-auto">
        <SyntaxHighlighter
          style={vscDarkPlus}
          language={language && language in languages ? language : "text"}
          PreTag="div"
          className="!m-0 !rounded-none !bg-[#141414] !p-4 font-mono text-sm"
          showLineNumbers={text.includes("\n")}
        >
          {text}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}

export function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="prose prose-lg prose-invert max-w-none prose-headings:font-display prose-headings:font-semibold prose-headings:uppercase prose-headings:[font-variation-settings:'wdth'_62.5] prose-h2:text-5xl prose-h3:text-4xl prose-p:leading-8 prose-p:text-bone/85 prose-a:text-bone prose-blockquote:border-l-signal prose-blockquote:font-display prose-blockquote:text-2xl prose-blockquote:not-italic prose-img:border prose-img:border-rule">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // Code blocks draw their own frame; drop the extra <pre> around them.
          pre: ({ children }) =>
            isValidElement(children) ? cloneElement(children as ReactElement<CodeProps>, { "data-block": true }) : <>{children}</>,
          code: Code,
          a: ({ node: _node, href = "", ...props }) => {
            const external = /^https?:\/\//.test(href);
            return (
              <a
                {...props}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="text-bone underline decoration-signal underline-offset-4 hover:text-signal"
              />
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
