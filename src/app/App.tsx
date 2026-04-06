import { useState, useEffect } from 'react';
import img2025CriticalMaterialsV1Base2 from "figma:asset/8ee9e863b4b0ee0a94e07651cb0081bdf6b3b3e4.png";
import imgHighlevelStrategy1 from "figma:asset/fe96ccb3dba99678ad1e3b71a20d27c12d144e7e.png";
import imgDrivers1 from "figma:asset/f24a7f19e19fd78b0f173ac3d0d79462902d482e.png";
import { AnchorPoint } from './components/AnchorPoint';
import { Popup } from './components/Popup';
import { Toggle } from './components/Toggle';
import { anchors } from './data/anchorData';

export default function App() {
  const [activePopup, setActivePopup] = useState<string | null>(null);
  const [showExplainers, setShowExplainers] = useState(true);

  const activeAnchor = anchors.find(anchor => anchor.id === activePopup);

  // Handle escape key to close popup
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activePopup) {
        setActivePopup(null);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [activePopup]);

  return (
    <div className="bg-[#f0e0c9] relative size-full overflow-hidden">
      {/* Base Image */}
      <div className="absolute h-[931.967px] left-0 top-[-2.55px] w-[1728px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img
            alt="Critical Materials Base"
            className="absolute h-full left-0 max-w-none top-0 w-[99.64%]"
            src={img2025CriticalMaterialsV1Base2}
          />
        </div>
      </div>

      {/* High Level Strategy Image */}
      <div className="absolute h-[440.488px] left-[1147.63px] overflow-clip top-[-51.38px] w-[592.965px]">
        <div className="absolute h-[446.226px] left-[22.85px] top-[-15.68px] w-[582.042px]">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img
              alt="High Level Strategy"
              className="absolute h-[98.21%] left-0 max-w-none top-[1.79%] w-[99.78%]"
              src={imgHighlevelStrategy1}
            />
          </div>
        </div>
      </div>

      {/* Drivers Section */}
      <div className="absolute h-[257.168px] left-[73.43px] top-[789.41px] w-[860.156px]">
        <div className="absolute h-[231.082px] left-0 top-0 w-[860.156px]">
          <img
            alt="Drivers"
            className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
            src={imgDrivers1}
          />
        </div>
        <p className="-translate-x-1/2 absolute font-['D-DIN:DIN-Bold',sans-serif] h-[17.09px] leading-[normal] left-[131.03px] not-italic text-[15px] text-black text-center top-[240.08px] w-[234.874px]">
          Declining Resource Efficiency
        </p>
        <p className="-translate-x-1/2 absolute font-['D-DIN:DIN-Bold',sans-serif] h-[17.09px] leading-[normal] left-[425.74px] not-italic text-[15px] text-black text-center top-[240.08px] w-[231.924px]">
          Geopolitical tension
        </p>
        <p className="-translate-x-1/2 absolute font-['D-DIN:DIN-Bold',sans-serif] h-[17.09px] leading-[normal] left-[729.5px] not-italic text-[15px] text-black text-center top-[240.08px] w-[234.548px]">
          Systemic demand drive
        </p>
      </div>

      {/* Toggle Button */}
      <div className="absolute left-[1493px] top-[963px] z-40">
        <Toggle
          enabled={showExplainers}
          onChange={setShowExplainers}
          label="Show explainer text"
        />
      </div>

      {/* Overlay Dim when popup is active */}
      {activePopup && (
        <div className="absolute inset-0 bg-black/50 z-30" onClick={() => setActivePopup(null)} />
      )}

      {/* Anchor Map */}
      <div className="absolute h-[693.758px] left-[87.02px] top-[131.5px] w-[1269.793px] z-20">
        {anchors.map((anchor) => (
          <div
            key={anchor.id}
            className="absolute"
            style={anchor.position}
          >
            <AnchorPoint
              label={showExplainers ? anchor.label : undefined}
              onClick={() => anchor.popup && setActivePopup(anchor.id)}
              isHighlighted={activePopup === anchor.id}
              isFlagged={anchor.isFlagged}
            />
          </div>
        ))}
      </div>

      {/* Popup */}
      {activePopup && activeAnchor?.popup && (
        <Popup
          title={activeAnchor.popup.title}
          number={activeAnchor.popup.number}
          imageSrc={activeAnchor.popup.imageSrc}
          content={activeAnchor.popup.content}
          sourceUrl={activeAnchor.popup.sourceUrl}
          onClose={() => setActivePopup(null)}
        />
      )}
    </div>
  );
}