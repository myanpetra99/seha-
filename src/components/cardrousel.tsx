"use client";
import React, { useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
interface Card {
  title: string;
  description: string;
  icon: string;
}

interface CardProps {
  cards: Card[];
}

export default function Cardrousel({ cards }: CardProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    initial: 0,
    
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
    created() {
      setLoaded(true);
    },
  });

  function parseSvgToHtml(svg: string) {
    return { __html: svg };
  }

  return (
    <>
      <div className="navigation-wrapper p-5">
        <div ref={sliderRef} className="keen-slider">
          {cards.map((card, idx) => (
            <div
              className="keen-slider__slide   px-10 py-9 bg-white rounded-md shadow-md"
              key={idx}
            >
              {" "}
              <div className=" w-10 h-10 rounded-full bg-[#CFDEED] flex justify-center items-center border-solid border-5 border-transparent">
                <span dangerouslySetInnerHTML={parseSvgToHtml(card.icon)} />
              </div>
              <div className="flex flex-col justify-center  font-Poppins text-[#274760]">
                <h3 className="text-[1.3em] font-Poppins mt-4">{card.title}</h3>
                <p className="text-[1em] mt-4">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
        {loaded && instanceRef.current && (
          <>
            <Arrow
              left
              onClick={(e: any) =>
                e.stopPropagation() || instanceRef.current?.prev()
              }
              disabled={currentSlide === 0}
            />

            <Arrow
              onClick={(e: any) =>
                e.stopPropagation() || instanceRef.current?.next()
              }
              disabled={
                currentSlide ===
                instanceRef.current.track.details.slides.length - 1
              }
            />
          </>
        )}
      </div>
      {loaded && instanceRef.current && (
        <div className="dots ">
          {[
            ...Array.from(
              Array(instanceRef.current.track.details.slides.length).keys()
            ),
          ].map((idx) => {
            return (
              <button
                key={idx}
                onClick={() => {
                  instanceRef.current?.moveToIdx(idx);
                }}
                className={"dot" + (currentSlide === idx ? " active" : "")}
              ></button>
            );
          })}
        </div>
      )}
    </>
  );
}

function Arrow(props: {
  disabled: boolean;
  left?: boolean;
  onClick: (e: any) => void;
}) {
  const disabled = props.disabled ? " arrow--disabled" : "";
  return (
    <svg
      onClick={props.onClick}
      className={`arrow ${
        props.left ? "arrow--left" : "arrow--right"
      } ${disabled}`}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      {props.left && (
        <path d="M16.67 0l2.83 2.829-9.339 9.175 9.339 9.167-2.83 2.829-12.17-11.996z" />
      )}
      {!props.left && (
        <path d="M5 3l3.057-3 11.943 12-11.943 12-3.057-3 9-9z" />
      )}
    </svg>
  );
}
