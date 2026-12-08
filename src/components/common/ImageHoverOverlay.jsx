import React from 'react';
import { Image as ImageIcon, Plus } from 'lucide-react';

/**
 * Horizontal sweep hover overlay with centered lightbox trigger matching index-3.php cards.
 */
export default function ImageHoverOverlay({
  onZoom,
  variant = 'circle',
  ariaLabel = 'Preview image',
}) {
  return (
    <div className="fv-image-overlay flex items-center justify-center">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onZoom?.();
        }}
        aria-label={ariaLabel}
        className={
          variant === 'square'
            ? 'flex h-10 w-10 items-center justify-center bg-white text-[#beb996] shadow-md transition-colors hover:bg-[#111111] hover:text-white cursor-pointer'
            : 'flex h-[50px] w-[50px] items-center justify-center rounded-full border-2 border-white text-white transition-colors hover:bg-white hover:text-[#beb996] cursor-pointer'
        }
      >
        {variant === 'square' ? (
          <Plus className="h-4 w-4" strokeWidth={2.5} />
        ) : (
          <ImageIcon className="h-4 w-4" strokeWidth={2} />
        )}
      </button>
    </div>
  );
}
