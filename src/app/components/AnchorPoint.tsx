import svgPaths from "../../imports/svg-7zing22dug";

interface AnchorPointProps {
  label?: string;
  onClick: () => void;
  isHighlighted?: boolean;
  isFlagged?: boolean;
}

function CrosshairIcon() {
  return (
    <div className="relative shrink-0 size-[20px]">
      <div className="absolute inset-[-5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
          <g>
            <path d={svgPaths.pb60700} fill="var(--fill-0, #4F4F4F)" fillOpacity="0.5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <path d="M21 11H17" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <path d="M5 11H1" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <path d="M11 5V1" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <path d="M11 21V17" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function FlagIcon() {
  return (
    <div className="relative shrink-0 size-[20px]">
      <div className="absolute inset-[-5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
          <g>
            <path d={svgPaths.pb60700} fill="var(--fill-0, #FF9D00)" fillOpacity="0.2" stroke="var(--stroke-0, #FF8400)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <g>
              <path d={svgPaths.p2be2a980} fill="var(--fill-0, #FF8400)" />
              <path d={svgPaths.p3ff14e40} stroke="var(--stroke-0, #FF8400)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}

export function AnchorPoint({ label, onClick, isHighlighted, isFlagged }: AnchorPointProps) {
  if (isFlagged) {
    return (
      <button
        onClick={onClick}
        className="bg-[#212121] content-stretch flex gap-[4px] items-center px-[6px] py-[4px] rounded-[20px] shadow-[0px_16px_32px_0px_rgba(12,12,13,0.1),0px_4px_4px_0px_rgba(12,12,13,0.05)] transition-transform hover:scale-110 cursor-pointer"
      >
        <FlagIcon />
        {label && (
          <div className="bg-[#212121] content-stretch flex items-center justify-center p-[4px] relative rounded-[4px] shrink-0">
            <p className="font-['D-DIN:DIN-Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">
              {label}
            </p>
          </div>
        )}
      </button>
    );
  }

  if (!label) {
    return (
      <button
        onClick={onClick}
        className="bg-[#212121] content-stretch flex items-center overflow-clip p-[4px] rounded-[20px] shadow-[0px_16px_32px_-4px_rgba(12,12,13,0.1),0px_4px_4px_-4px_rgba(12,12,13,0.05)] transition-transform hover:scale-110 cursor-pointer"
      >
        <div className="flex items-center justify-center relative shrink-0 size-[24px]">
          <div className="flex-none rotate-90">
            <CrosshairIcon />
          </div>
        </div>
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`bg-[#212121] content-stretch flex gap-[4px] items-start overflow-clip p-[4px] rounded-[20px] shadow-[0px_16px_32px_-4px_rgba(12,12,13,0.1),0px_4px_4px_-4px_rgba(12,12,13,0.05)] transition-all hover:scale-105 cursor-pointer ${
        isHighlighted ? 'ring-2 ring-white ring-offset-2 ring-offset-[#212121]' : ''
      }`}
    >
      <div className="flex items-center justify-center relative shrink-0 size-[24px]">
        <div className="flex-none rotate-90">
          <CrosshairIcon />
        </div>
      </div>
      <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[4px] shrink-0">
        <p className="font-['D-DIN:DIN-Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-left text-white whitespace-nowrap">
          {label}
        </p>
      </div>
    </button>
  );
}
