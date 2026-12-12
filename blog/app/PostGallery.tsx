"use client";

import { useState } from "react";
import Image from "next/image";
import { blog } from "./data";
import { Icon } from "./Icon";
import styles from "./blog.module.css";

export const photos = blog?.storage.from("blog-images");

export async function removeUnusedPhotos(paths: string[]) {
  if (paths.length) await photos?.remove(paths);
}

export function PostGallery({ paths }: { paths: string[] }) {
  const [index, setIndex] = useState(0);
  const current = index % Math.max(1, paths.length);
  if (!photos || !paths.length) return null;
  const source = photos.getPublicUrl(paths[current]).data.publicUrl;
  const count = paths.length;

  return (
    <section aria-label="Post images" className={styles.gallery}>
      <Image className={styles.photo} src={source} width={960} height={640}
        alt={count > 1 ? `Post image ${current + 1} of ${count}` : "Post image"} unoptimized />
      {count > 1 && <div className={styles.galleryControls}>
        <button type="button" className="btn btn-outline" aria-label="Previous image"
          onClick={() => setIndex((current + count - 1) % count)}><Icon name="prev" /></button>
        <span aria-live="polite">{current + 1} / {count}</span>
        <button type="button" className="btn btn-outline" aria-label="Next image"
          onClick={() => setIndex((current + 1) % count)}><Icon name="next" /></button>
      </div>}
    </section>
  );
}
