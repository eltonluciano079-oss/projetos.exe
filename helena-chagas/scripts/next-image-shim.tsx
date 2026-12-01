import type { CSSProperties, ImgHTMLAttributes } from "react";

/** Substitui next/image na prévia estática: usa <img> com caminho relativo. */
type Props = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  alt: string;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  quality?: number;
};

export default function Image({ src, alt, fill, priority, loading, style, width, height, quality: _q, ...rest }: Props) {
  void _q;
  const s: CSSProperties = fill ? { position: "absolute", inset: 0, width: "100%", height: "100%", ...style } : { ...style };
  return (
    <img
      src={src.replace(/^\//, "")}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      loading={priority ? "eager" : loading}
      decoding="async"
      style={s}
      {...rest}
    />
  );
}
