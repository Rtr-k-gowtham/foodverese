import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * Industry article / insight card.
 */
export default function ArticleCard({ article }) {
  return (
    <article className="flex flex-col border border-[#E5E0D8] bg-white">
      <div className="aspect-[16/10] w-full overflow-hidden bg-[#E5E0D8]">
        <img
          src={article.image}
          alt={article.title}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#38651C]">
            {article.category}
          </p>
          <h3 className="mt-2 text-[16px] font-semibold leading-snug text-[#292725]">
            {article.title}
          </h3>
          <p className="mt-2 text-[13.5px] leading-[1.6] text-[#5C5752]">
            {article.description}
          </p>
        </div>
        <div className="mt-4 border-t border-[#E5E0D8] pt-3">
          <Link
            to={`/articles/${article.id}`}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#741B20] hover:underline"
          >
            Read More
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
