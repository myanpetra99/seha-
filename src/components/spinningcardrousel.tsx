'use client'
import React from "react";
import { useKeenSlider, KeenSliderPlugin } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

interface Card {
  title: string;
  description: string;
  icon: string;
}

interface CardProps {
  cards: Card[];
}

const carousel: KeenSliderPlugin = (slider) => {
  const z = 300;
  function rotate() {
    const deg = 360 * slider.track.details.progress;
    slider.container.style.transform = `translateZ(-${z}px) rotateY(${-deg}deg)`;
  }
  slider.on("created", () => {
    const deg = 360 / slider.slides.length;
    slider.slides.forEach((element, idx) => {
      element.style.transform = `rotateY(${deg * idx}deg) translateZ(${z}px)`;
    });
    rotate();
  });
  slider.on("detailsChanged", rotate);
};

export default function Cardrousel({ cards }: CardProps) {
  const [sliderRef] = useKeenSlider<HTMLDivElement>(
    {
      loop: true,
      selector: ".carousel__cell",
      renderMode: "custom",
      mode: "free-snap",
    },
    [carousel]
  );

  function parseSvgToHtml(svg: string) {
    return { __html: svg };
  }

  return (
    <div className="wrapper">
      <div className="scene">
        <div className="carousel keen-slider" ref={sliderRef}>
          {cards.map((card, idx) => (
            <div className={`  px-5 py-9 bg-white rounded-md shadow-md  carousel__cell number-slide${idx}`} key={idx} >
              {" "}
              <div className=" w-10 h-10 rounded-full bg-[#CFDEED] flex justify-center items-center">
                <span dangerouslySetInnerHTML={parseSvgToHtml(card.icon)} />
              </div>
              <div className="flex flex-col justify-center items-center font-Poppins text-[#274760]">
                <h3 className="text-[1em] font-Poppins mt-4">{card.title}</h3>
                <p className="text-[0.7em] mt-4">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
