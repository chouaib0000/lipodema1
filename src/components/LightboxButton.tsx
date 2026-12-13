'use client';

import { useState, type ReactNode } from 'react';
import Lightbox from './Lightbox';

/** Any picture that opens the full-screen viewer when tapped. */
export default function LightboxButton({ images, label, className, children }: { images: string[]; label: string; className?: string; children: ReactNode }) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <button type="button" onClick={() => setIndex(0)} className={className}>{children}</button>
      {index !== null && <Lightbox images={images} index={index} label={label} onIndex={setIndex} onClose={() => setIndex(null)} />}
    </>
  );
}
