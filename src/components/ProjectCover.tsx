import Image from "next/image";
import { publicImageSize } from "@/utils/image";
import type { ContentEntry } from "@/utils/utils";
import styles from "./ProjectCover.module.scss";

type ProjectCoverProps = {
  project: ContentEntry;
  // Shown on the drawn cover, for example "03".
  index: string;
  sizes: string;
  priority?: boolean;
};

// The name before any subtitle: "MBARC: Medical Equipment…" becomes "MBARC".
export function shortTitle(title: string) {
  return title.split(":")[0].trim();
}

// A project's screenshot in a frame. Projects without one get a cover set in type.
export function ProjectCover({ project, index, sizes, priority = false }: ProjectCoverProps) {
  const { title, images, tags } = project.metadata;
  const src = images[0];
  const size = src ? publicImageSize(src) : null;

  if (src && size) {
    return (
      <div className={`bezel ${styles.cover}`}>
        <div className={styles.media}>
          <Image
            src={src}
            alt={`Screenshot of ${shortTitle(title)}`}
            width={size.width}
            height={size.height}
            sizes={sizes}
            priority={priority}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`bezel ${styles.cover}`} aria-hidden="true">
      <div className={styles.drawn}>
        <span className={`mono ${styles.index}`}>No. {index}</span>
        <span className={styles.name} data-cover-name>
          {shortTitle(title)}
        </span>
        <span className={`mono ${styles.stack}`}>{tags.slice(0, 3).join(" · ")}</span>
      </div>
    </div>
  );
}
