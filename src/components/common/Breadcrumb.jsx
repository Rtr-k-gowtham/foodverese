import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/**
 * Corporate breadcrumb trail for subpages.
 */
export default function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-[12px] text-[#5C5752]">
      <Link to="/" className="transition-colors hover:text-[#741B20]">
        Home
      </Link>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={item.label}>
            <ChevronRight className="h-3.5 w-3.5 text-[#B69A63]" />
            {isLast || !item.to ? (
              <span className="font-medium text-[#741B20]">{item.label}</span>
            ) : (
              <Link to={item.to} className="transition-colors hover:text-[#741B20]">
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
