import svgPaths from "./svg-szklchyx6c";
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

function Group() {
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

function Group1() {
  return (
    <div className="absolute contents left-[48px] top-[52px]">
      <Back />
      <Group />
    </div>
  );
}

export default function MacBookPro() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-name="MacBook Pro - 130">
      <Group1 />
      <div className="absolute h-[668px] left-[calc(50%-1.5px)] top-1/2 translate-x-[-50%] translate-y-[-50%] w-[1193px]" data-name="download (10) (1) 1">
        <div className="absolute inset-0 overflow-hidden">
          <video autoPlay className="absolute h-[100.21%] left-[0.25%] max-w-none top-[-0.03%] w-[99.75%]" controlsList="nodownload" loop playsInline>
            <source src="/_videos/v1/c7ae15e9c27a4ed0fb2c2d8662f6de23a4bd4ebd" />
          </video>
        </div>
      </div>
      <div className="absolute h-[16px] left-[calc(41.67%+76px)] top-[56px] w-[88px]" data-name="eclipse-digital-media-digital-signage-solutions-matalan-led-wall-logo 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgEclipseDigitalMediaDigitalSignageSolutionsMatalanLedWallLogo1} />
      </div>
    </div>
  );
}