import svgPaths from "./svg-jq42pa2hxy";
import imgScreenShot20210329At3531 from "figma:asset/0137709e8e3c9be1c8ad393a3aebc64b7198dde3.png";
import imgEclipseDigitalMediaDigitalSignageSolutionsMatalanLedWallLogo1 from "figma:asset/944f7bf55d07b56d19dd335e567779266417e0b1.png";

function Back() {
  return (
    <div className="absolute left-[48px] size-[24px] top-[52px]" data-name="Back">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_1_102)" id="Back">
          <g id="Vector"></g>
          <path d={svgPaths.p8d2f900} fill="var(--fill-0, black)" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_1_102">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute h-[12px] left-[calc(91.67%+55px)] top-[59px] w-[17px]">
      <div className="absolute bottom-0 left-0 right-0 top-[-8.33%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 13">
          <g id="Group 49718">
            <line id="Line 385" stroke="var(--stroke-0, black)" x2="17" y1="0.5" y2="0.5" />
            <line id="Line 386" stroke="var(--stroke-0, black)" x2="17" y1="6.5" y2="6.5" />
            <line id="Line 387" stroke="var(--stroke-0, black)" x2="17" y1="12.5" y2="12.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-[48px] top-[52px]">
      <Back />
      <Group1 />
    </div>
  );
}

function PointerCursor() {
  return (
    <div className="relative size-[40px]" data-name="Pointer Cursor">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="Pointer Cursor">
          <path d={svgPaths.p1b9b7100} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p2fc2200} fill="var(--fill-0, black)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Bottom() {
  return (
    <div className="absolute contents left-[calc(33.33%+0.5px)] top-[663px]" data-name="Bottom">
      <div className="absolute bg-[#9d2f26] h-[44px] left-[calc(33.33%+0.5px)] opacity-90 top-[663px] w-[120px]" />
      <p className="absolute font-['Playfair_Display:Regular',sans-serif] font-normal leading-[1.4] left-[calc(33.33%+61px)] text-[#f4f2eb] text-[14px] text-center top-[675px] translate-x-[-50%] w-[78px]">100% Wool</p>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-[calc(58.33%+25px)] top-[226px]">
      <div className="absolute bg-[#9d2f26] h-[44px] left-[calc(58.33%+25px)] opacity-90 top-[226px] w-[154px]" />
      <div className="absolute flex flex-col font-['Playfair_Display:Regular',sans-serif] font-normal justify-center leading-[0] left-[calc(58.33%+102px)] text-[#f4f2eb] text-[14px] text-center text-nowrap top-[248px] translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[1.4] whitespace-pre">Cable Knit Jumper</p>
      </div>
    </div>
  );
}

function Top() {
  return (
    <div className="absolute contents left-[calc(58.33%+15px)] top-[226px]" data-name="Top">
      <Group />
      <div className="absolute flex h-[12px] items-center justify-center left-[calc(58.33%+15px)] top-[281px] w-[163.5px]">
        <div className="flex-none rotate-[180deg]">
          <div className="h-[12px] relative w-[163.5px]">
            <div className="absolute bottom-[-4.17%] left-0 right-[-0.22%] top-[-2.95%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 164 13">
                <path d={svgPaths.p392ee800} id="Vector 35" stroke="var(--stroke-0, #A6433B)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MacBookPro() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-name="MacBook Pro - 127">
      <div className="absolute h-[448px] left-[calc(50%+0.5px)] top-1/2 translate-x-[-50%] translate-y-[-50%] w-[457px]" data-name="Screen Shot 2021-03-29 at 3.53 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgScreenShot20210329At3531} />
      </div>
      <Group2 />
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*0.7071067690849304)+(var(--transform-inner-height)*0.7071067690849304)))] items-center justify-center left-[calc(50%+18px)] top-[522px] w-[calc(1px*((var(--transform-inner-height)*0.7071067690849304)+(var(--transform-inner-width)*0.7071067690849304)))]" style={{ "--transform-inner-width": "40", "--transform-inner-height": "40" } as React.CSSProperties}>
        <div className="flex-none rotate-[315deg]">
          <PointerCursor />
        </div>
      </div>
      <div className="absolute h-[16px] left-[calc(41.67%+76px)] top-[56px] w-[88px]" data-name="eclipse-digital-media-digital-signage-solutions-matalan-led-wall-logo 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgEclipseDigitalMediaDigitalSignageSolutionsMatalanLedWallLogo1} />
      </div>
      <div className="absolute h-[448px] left-[calc(50%+0.5px)] top-1/2 translate-x-[-50%] translate-y-[-50%] w-[457px]" data-name="Screen Shot 2021-03-29 at 3.53 2" />
      <Bottom />
      <div className="absolute h-[12px] left-[33.33%] top-[640px] w-[130px]">
        <div className="absolute bottom-[-4.17%] left-0 right-[-0.27%] top-[-2.95%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 131 13">
            <path d="M0 12.3536H118L130 0.353553" id="Vector 34" stroke="var(--stroke-0, #A6433B)" />
          </svg>
        </div>
      </div>
      <Top />
    </div>
  );
}