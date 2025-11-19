import imgDownload1 from "figma:asset/0a4e668015ad25b8bdd62e2bc0332af54db61552.png";

function Heading() {
  return (
    <div className="absolute h-[96px] left-[calc(50%-0.47px)] top-1/2 translate-x-[-50%] translate-y-[-50%] w-[843.055px]" data-name="Heading 1">
      <p className="absolute font-['Inter:Black',sans-serif] font-black leading-[96px] left-[422px] not-italic text-[96px] text-center text-nowrap text-white top-px tracking-[-1.92px] translate-x-[-50%] whitespace-pre">FEEL YOURSELF</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[28px] left-1/2 top-[778px] translate-x-[-50%] w-[1412px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[28px] left-[706.41px] not-italic text-[18px] text-center text-nowrap text-white top-0 tracking-[-0.4395px] translate-x-[-50%] whitespace-pre">Tap anywhere to start</p>
    </div>
  );
}

export default function MacBookPro() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-name="MacBook Pro - 134">
      <div className="absolute h-[900px] left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] w-[1650px]" data-name="download 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgDownload1} />
      </div>
      <Heading />
      <Paragraph />
    </div>
  );
}