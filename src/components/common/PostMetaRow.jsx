import React from 'react';

/**
 * Dot-separated metadata row matching index-3.php .post-info (#5e5e5e text & #f7eee2 dots).
 */
export default function PostMetaRow({ items = [], className = '' }) {
  if (!items.length) return null;

  return (
    <ul className={`flex flex-wrap items-center gap-y-1 text-[12px] text-[#5e5e5e] ${className}`}>
      {items.map((item, idx) => (
        <li key={item} className="inline-flex items-center">
          <span>{item}</span>
          {idx < items.length - 1 && (
            <span
              aria-hidden="true"
              className="mx-2.5 inline-block h-1.5 w-1.5 rounded-full bg-[#f7eee2] ring-1 ring-[#e2d6c6]"
            />
          )}
        </li>
      ))}
    </ul>
  );
}
