"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { blog, imageTypes, postImages, postText, type Post } from "./data";
import { PostBody } from "./PostBody";
import { photos, removeUnusedPhotos } from "./PostGallery";
import styles from "./blog.module.css";

const maxImages = 10;
const maxBody = 12000;

export function PostEditor({ post, done, cancel }: {
  post?: Post;
  done: () => Promise<void>;
  cancel?: () => void;
}) {
  const original = postImages(post);
  const editor = useRef<HTMLTextAreaElement>(null);
  const [images, setImages] = useState<(string | File)[]>(original);
  const [body, setBody] = useState(postText(post).body);
  const [preview, setPreview] = useState(false);
  const [link, setLink] = useState<{ start: number; end: number; label: string; url: string }>();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  function addImages(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (images.length + files.length > maxImages) {
      setError(`Choose up to ${maxImages} images per post.`);
      return;
    }
    if (files.some((file) => !Object.hasOwn(imageTypes, file.type) || !file.size || file.size > 5 * 1024 * 1024)) {
      setError("Choose JPG, PNG or WebP images up to 5 MB each.");
      return;
    }

    setError("");
    setImages((current) => [...current, ...files]);
  }

  function selection() {
    return {
      start: editor.current?.selectionStart ?? body.length,
      end: editor.current?.selectionEnd ?? body.length,
    };
  }

  function insert(start: number, end: number, value: string) {
    const next = body.slice(0, start) + value + body.slice(end);
    if (next.length > maxBody) {
      setError("The post is limited to 12,000 characters.");
      return false;
    }
    setBody(next);
    setError("");
    requestAnimationFrame(() => {
      editor.current?.focus();
      editor.current?.setSelectionRange(start + value.length, start + value.length);
    });
    return true;
  }

  function format(kind: "heading" | "paragraph" | "bold") {
    const { start, end } = selection();
    const selected = body.slice(start, end);
    if (kind === "heading") {
      const lineStart = body.lastIndexOf("\n", start - 1) + 1;
      insert(lineStart, lineStart, "## ");
    } else if (kind === "bold") {
      insert(start, end, `**${selected || "Bold text"}**`);
    } else {
      insert(start, end, `\n\n${selected}`);
    }
  }

  function addLink() {
    if (!link) return;
    let url: URL;
    try {
      url = new URL(link.url.trim());
      if (!["http:", "https:"].includes(url.protocol) || !link.label.trim()) throw new Error();
    } catch {
      setError("Enter link text and a valid https:// or http:// URL.");
      return;
    }
    const label = link.label.trim().replace(/[\\[\]]/g, "\\$&").replace(/\s+/g, " ");
    const address = url.href.replace(/</g, "%3C").replace(/>/g, "%3E");
    if (insert(link.start, link.end, `[${label}](<${address}>)`)) setLink(undefined);
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!blog || !photos || pending || link) return;
    const form = event.currentTarget;
    const title = String(new FormData(form).get("title") ?? "").trim();
    if (!body.trim()) {
      setError("Write something before publishing.");
      return;
    }
    const uploaded: string[] = [];
    const paths: string[] = [];
    setPending(true);
    setError("");
    try {
      for (const image of images) {
        if (typeof image === "string") {
          paths.push(image);
          continue;
        }
        const extension = imageTypes[image.type as keyof typeof imageTypes];
        const name = `${crypto.randomUUID()}.${extension}`;
        const { error: uploadError } = await photos.upload(name, image);
        if (uploadError) throw uploadError;
        paths.push(name);
        uploaded.push(name);
      }

      const values = { title: title || null, body: body.trim(), image_path: paths[0] ?? null, image_paths: paths };
      const query = post
        ? blog.from("blog_posts").update(values).eq("id", post.id)
        : blog.from("blog_posts").insert(values);
      if (post) {
        if (post.image_paths) query.eq("image_paths", `{${post.image_paths.join(",")}}`);
        else query.is("image_paths", null);
      }
      const { error: saveError } = await query.select("id").single();
      if (saveError) throw saveError;
    } catch {
      await removeUnusedPhotos(uploaded);
      setError("Could not save the post. Try again.");
      return;
    } finally {
      setPending(false);
    }

    form.reset();
    setBody("");
    setImages([]);
    setPreview(false);
    await done();
    await removeUnusedPhotos(original.filter((path) => !paths.includes(path)));
  }

  return (
    <form className={styles.editor} onSubmit={save}>
      <label>
        {post ? "Edit post title" : "Post title"}
        <input name="title" defaultValue={postText(post).title} maxLength={120} placeholder="Add a title" disabled={pending} />
      </label>

      <div className={styles.toolbar} role="group" aria-label="Post formatting">
        <button type="button" disabled={pending || preview || !!link} onClick={() => format("heading")}>Heading</button>
        <button type="button" disabled={pending || preview || !!link} onClick={() => format("paragraph")}>Paragraph</button>
        <button type="button" disabled={pending || preview || !!link} onClick={() => format("bold")}><strong>Bold</strong></button>
        <button type="button" disabled={pending || preview || !!link} onClick={() => {
          const { start, end } = selection();
          setLink({ start, end, label: body.slice(start, end), url: "" });
        }}>Link</button>
        <button type="button" aria-pressed={preview} disabled={pending || !!link} onClick={() => setPreview(!preview)}>Preview</button>
      </div>

      {link && <fieldset className={styles.linkEditor} onKeyDown={(event) => {
        if (event.key === "Enter") { event.preventDefault(); addLink(); }
      }}>
        <label>Link text<input value={link.label} onChange={(event) => setLink({ ...link, label: event.target.value })} /></label>
        <label>URL<input type="text" inputMode="url" placeholder="https://example.com" value={link.url} onChange={(event) => setLink({ ...link, url: event.target.value })} /></label>
        <div className={styles.controls}>
          <button type="button" className="btn btn-outline" onClick={() => { setLink(undefined); setError(""); }}>Cancel</button>
          <button type="button" className="btn btn-accent" onClick={addLink}>Insert link</button>
        </div>
      </fieldset>}

      {preview && <PostBody body={body || "Start writing to preview your post."} formatted />}
      <label hidden={preview} style={preview ? { display: "none" } : undefined}>
        Post text
        <textarea ref={editor} rows={7} placeholder="What are you working on?" value={body} onChange={(event) => setBody(event.target.value)}
          maxLength={maxBody} disabled={pending || !!link} />
      </label>

      <label className={styles.upload}>
        Add images
        <input type="file" multiple accept={Object.keys(imageTypes).join(",")} onChange={addImages} disabled={pending || images.length >= maxImages} />
        <small>Up to 10 JPG, PNG or WebP images, 5 MB each.</small>
      </label>
      {images.length > 0 && <ol className={styles.imageList}>
        {images.map((image, index) => <li key={index}>
          <span>{typeof image === "string" ? `Saved image ${index + 1}` : image.name}</span>
          <button type="button" aria-label={`Remove image ${index + 1}`} disabled={pending} onClick={() => {
            setImages((current) => current.filter((_, position) => position !== index));
            setError("");
          }}>Remove</button>
        </li>)}
      </ol>}
      {error && <p className={styles.status} role="alert">{error}</p>}
      <div className={styles.controls}>
        {cancel && <button type="button" className="btn btn-outline" disabled={pending} onClick={cancel}>Cancel</button>}
        <button className="btn btn-accent" disabled={pending || !!link}>{pending ? "Saving…" : post ? "Save changes" : "Publish"}</button>
      </div>
    </form>
  );
}
