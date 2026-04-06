interface ToggleProps {
  enabled: boolean;
  onChange: (enabled: boolean) => void;
  label: string;
}

export function Toggle({ enabled, onChange, label }: ToggleProps) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className="bg-[rgba(0,0,0,0.7)] content-stretch flex gap-[4px] items-center rounded-[20px] px-[10px] py-[8px] cursor-pointer hover:bg-[rgba(0,0,0,0.8)] transition-colors"
    >
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[49.613px]">
        <div
          className={`aspect-[51/31] overflow-clip relative rounded-[100px] shrink-0 w-full transition-colors ${
            enabled ? 'bg-[#ae86c5]' : 'bg-[#999]'
          }`}
        >
          <div
            className={`absolute bg-white rounded-[100px] shadow-[0px_0px_0px_0px_rgba(0,0,0,0.04),0px_1.742px_4.645px_0px_rgba(0,0,0,0.15),0px_1.742px_0.581px_0px_rgba(0,0,0,0.06)] size-[15.677px] top-1/2 -translate-y-1/2 transition-all ${
              enabled ? 'right-[1.16px]' : 'left-[1.16px]'
            }`}
          />
        </div>
      </div>
      <div className="h-[16px] relative shrink-0 w-[110px]">
        <p className="absolute font-['D-DIN:DIN-Bold',sans-serif] inset-0 leading-[14px] not-italic text-[12px] text-white">
          {label}
        </p>
      </div>
    </button>
  );
}
