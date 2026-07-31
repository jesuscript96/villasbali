import React, { useState } from 'react';

interface SmartImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  /**
   * Ordered list of candidate image URLs. The first one that loads wins.
   * Falsy entries are ignored. Typical order:
   *   [ baserowUrl, localImg('hero.jpg'), UNSPLASH_PLACEHOLDER ]
   * If a source 404s / errors, the next one is tried automatically.
   */
  sources: Array<string | undefined | null>;
}

/**
 * <img> that gracefully falls through a priority list of sources.
 * Lets the CMS (Baserow) or a locally-dropped file in /public/images take
 * priority, with a remote placeholder as the last resort so the page never
 * shows a broken image.
 */
export default function SmartImage({ sources, alt = '', ...rest }: SmartImageProps) {
  const list = sources.filter(Boolean) as string[];
  const [idx, setIdx] = useState(0);

  if (list.length === 0) return null;

  const src = list[Math.min(idx, list.length - 1)];

  return (
    <img
      {...rest}
      src={src}
      alt={alt}
      onError={() => setIdx((i) => (i < list.length - 1 ? i + 1 : i))}
    />
  );
}
