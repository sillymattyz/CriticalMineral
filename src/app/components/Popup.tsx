import svgPaths from "../../imports/svg-h5rg12s24f";
import { ReactNode } from "react";

interface PopupProps {
  title: string;
  number: number;
  imageSrc?: string;
  content: ReactNode;
  onClose: () => void;
  sourceUrl?: string;
}

function CloseIcon() {
  return (
    <div className="relative shrink-0 size-[24px]">
      <div className="absolute inset-[20.83%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
          <path d={svgPaths.p2aa77200} fill="var(--fill-0, #1D1B20)" />
        </svg>
      </div>
    </div>
  );
}

function LaunchIcon() {
  return (
    <div className="relative shrink-0 size-[24px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g>
          <path d={svgPaths.p27fb90f0} fill="var(--fill-0, black)" />
        </g>
      </svg>
    </div>
  );
}

export function Popup({ title, number, imageSrc, content, onClose, sourceUrl }: PopupProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fadeIn">
      <div className="bg-white content-stretch flex flex-col gap-[20px] items-start justify-center p-[20px] rounded-[16px] shadow-[0px_16px_32px_0px_rgba(12,12,13,0.1),0px_4px_4px_0px_rgba(12,12,13,0.05)] max-w-[600px] max-h-[80vh] overflow-y-auto animate-scaleIn">
        {/* Header */}
        <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
            <div className="bg-[#ebedf0] content-stretch flex flex-col items-center justify-center px-[6px] py-[4px] relative rounded-[20px] shrink-0 size-[32px]">
              <p className="font-['Open_Sans:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[12px] text-black text-center w-full">
                {number}
              </p>
            </div>
            <p className="font-['Open_Sans:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[12px] text-black max-w-[400px]">
              {title}
            </p>
          </div>
          <button
            onClick={onClose}
            className="content-stretch flex items-center p-[4px] relative rounded-[30px] shrink-0 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Image */}
        {imageSrc && (
          <div className="relative rounded-[12px] shrink-0 w-full h-[200px] overflow-hidden">
            <img alt={title} className="absolute inset-0 w-full h-full object-cover" src={imageSrc} />
          </div>
        )}

        {/* Content */}
        <div className="content-stretch flex font-['Open_Sans:Regular',sans-serif] font-normal gap-[20px] items-start leading-[0] relative shrink-0 text-black w-full">
          {content}
        </div>

        {/* CTA */}
        {sourceUrl && (
          <div className="content-stretch flex flex-col items-end relative shrink-0 w-full">
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="content-stretch flex gap-[4px] items-center justify-center p-[8px] relative rounded-[8px] shrink-0 hover:bg-gray-100 transition-colors"
            >
              <p className="font-['Open_Sans:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[12px] text-black whitespace-nowrap underline">
                View source
              </p>
              <LaunchIcon />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
