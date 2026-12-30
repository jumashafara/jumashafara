import "katex/dist/katex.min.css";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";

/** Maths alone on a line is shown large, on its own row. The parser wants the $$ on separate lines for that. */
const displayMaths = (text: string) => text.replace(/^\$\$(.+)\$\$$/gm, (_, maths) => `$$\n${maths}\n$$`);

/** Markdown from admin, with maths ($x$), code colouring and plain HTML tables. */
export function Prose({ children }: { children: string }) {
  return (
    <div className="prose">
      <Markdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeRaw, rehypeKatex, rehypeSlug, rehypeHighlight]}
        components={{ table: ({ children }) => <div className="scroll-x" tabIndex={0}><table>{children}</table></div> }}
      >
        {displayMaths(children)}
      </Markdown>
    </div>
  );
}
