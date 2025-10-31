import React, { useEffect, useState } from 'react';
import { ChevronUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="hidden md:flex fixed bottom-6 right-6 h-12 w-12 items-center justify-center rounded-full bg-black text-white shadow-lg hover:bg-neutral-800 transition-colors z-50"
      aria-label="Back to top"
    >
      <ChevronUp size={22} />
    </button>
  );
}
