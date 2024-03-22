
interface CardProps {
  title: string;
  description: string;
  img: string;
}

export default function Card({ title, description, img }: CardProps) {

  function parseSvgToHtml(svg: string) {
    return { __html: svg };
  }

  return (
    <div className=" md:px-10 md:py-12 bg-white rounded-xl shadow-md m-5">
      <div className=" w-20 h-20 rounded-full bg-[#CFDEED] flex justify-center items-center">
      <span dangerouslySetInnerHTML={parseSvgToHtml(img)} />
      </div>
      <div className="flex flex-col justify-center items-center md:items-start font-Poppins text-[#274760]">
        <h3 className="text-[1.5vw] font-Poppins mt-4">{title}</h3>
        <p className="mt-4 leading-loose text-[1.2vw] font-thin">{description}</p>
      </div>
    </div>
  );
}
