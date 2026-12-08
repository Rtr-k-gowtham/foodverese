import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/**
 * Floating scroll-to-top button matching index-3.php .scroll-to-top (#de9190 on white).
 */
export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className="fv-modal-enter fixed bottom-4 right-4 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#de9190] shadow-[0_0_10px_rgba(0,0,0,0.15)] transition-colors duration-300 hover:bg-[#de9190] hover:text-white cursor-pointer"
    >
      <ArrowUp className="h-4 w-4" strokeWidth={2.2} />
    </button>
  );
}
