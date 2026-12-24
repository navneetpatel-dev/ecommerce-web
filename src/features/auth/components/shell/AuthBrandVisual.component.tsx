import { SafeImage } from "@/shared/components/media/SafeImage.component";
import { cn } from "@/shared/utils/dom/cn";
import { authBrandVisualStyles as styles } from "../../styles/shell/authBrandVisual.styles";

const COLLAGE_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&q=80",
    alt: "",
    className: "right-0 top-[13%] w-[min(92%,13rem)]",
  },
  {
    src: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
    alt: "",
    className: "right-0 top-[41%] w-[min(92%,13rem)]",
  },
  {
    src: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&w=800&q=80",
    alt: "",
    className: "right-0 top-[69%] w-[min(92%,13rem)]",
  },
] as const;

/** Decorative product collage for the auth brand panel (desktop). */
export function AuthBrandVisual({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn(styles.visualRoot, className)}>
      <div className={styles.visualColumn}>
        {COLLAGE_IMAGES.map(({ src, alt, className: frameClassName }) => (
          <div key={src} className={cn(styles.visualCard, frameClassName)}>
            <SafeImage
              src={src}
              alt={alt}
              fill
              sizes="(min-width: 1024px) 240px, 0px"
              className={styles.visualImage}
              priority={false}
            />
            <div className={styles.visualGlowTop} />
          </div>
        ))}

        {/* Fade collage into page bg — scoped to collage column only (no full-height seam). */}
        <div className={styles.visualGlowLeft} />
      </div>
    </div>
  );
}
