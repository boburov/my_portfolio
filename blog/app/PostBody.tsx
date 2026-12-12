import Markdown from "react-markdown";
import styles from "./blog.module.css";

export function PostBody({ body, formatted }: { body: string; formatted: boolean }) {
  if (!formatted) return <p className={styles.body}>{body}</p>;

  return (
    <div className={styles.formattedBody}>
      <Markdown
        skipHtml
        disallowedElements={["img"]}
        urlTransform={(value) => /^https?:\/\//i.test(value) ? value : ""}
        components={{ h1: "h2", a: ({ children, href }) => href
          ? <a href={href} rel="noopener noreferrer">{children}</a>
          : <>{children}</> }}
      >
        {body}
      </Markdown>
    </div>
  );
}
