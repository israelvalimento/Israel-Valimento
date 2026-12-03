import { imageVariants } from "../assets/imageVariants.js";

export default function Picture({
  src,
  alt,
  width,
  height,
  priority = false,
  className,
  ...imgProps
}) {
  const variants = imageVariants[src];

  return (
    <picture>
      {variants?.avif && <source srcSet={variants.avif} type="image/avif" />}
      {variants?.webp && <source srcSet={variants.webp} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        {...imgProps}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        {...(priority ? { fetchpriority: "high" } : {})}
      />
    </picture>
  );
}
