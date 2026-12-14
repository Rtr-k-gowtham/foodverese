import React from 'react';
import { FileText, Mail } from 'lucide-react';
import { companyContact } from '../../data/homeData';

/**
 * Corporate resource / brochure request card.
 */
export default function DownloadCard({ item }) {
  const mailHref = `mailto:${companyContact.email}?subject=${encodeURIComponent(
    `Request: ${item.title}`
  )}`;

  return (
    <div className="flex flex-col justify-between border border-[#E5E0D8] bg-white p-6">
      <div>
        <div className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-[#E5E0D8] bg-white text-[#741B20]">
          <FileText className="h-5 w-5" strokeWidth={1.7} />
        </div>
        <h3 className="mt-4 text-[16px] font-semibold text-[#292725]">{item.title}</h3>
        <p className="mt-2 text-[13.5px] leading-[1.6] text-[#5C5752]">{item.description}</p>
      </div>
      <div className="mt-5 border-t border-[#E5E0D8] pt-4">
        <a
          href={mailHref}
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#741B20] hover:underline"
        >
          <Mail className="h-3.5 w-3.5" />
          {item.format}
        </a>
      </div>
    </div>
  );
}
