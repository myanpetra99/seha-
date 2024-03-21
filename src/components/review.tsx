"use client";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import Image from "next/image";
import React, { useEffect, useState, useRef } from "react";

const animation = { duration: 5000, easing: (t: number) => t };

interface Review {
  review: string;
  name: string;
  occupation: string;
}

interface ReviewProps {
  reviews: Review[];
}

export default function Review(
  { reviews }: ReviewProps,
  numberPerPage: number = 2
) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const sliderContainerRef = useRef<HTMLDivElement>(null);
  const [sliderRef, slider] = useKeenSlider<HTMLDivElement>({
    loop: true,
    mode: "free-snap",
    renderMode: "performance",
    breakpoints: {
      "(min-width: 400px)": {
        slides: { perView: 1},
      },
      "(min-width: 1000px)": {
        slides: { perView: 2, spacing: 10 },
      },
    },
    slides: { perView: 1 },
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
    created() {
      setLoaded(true);
    },
  });

  // Listen for resize events
  useEffect(() => {
    const interval = setInterval(() => {
      if (slider?.current) {
      }
      slider?.current?.next();
    }, 5000);

    const handleResize = () => {
      // Update the state based on the window width
      setIsMobile(window.innerWidth < 768);
    };

    // Set the initial state based on the current window width
    handleResize();

    // Add event listener
    window.addEventListener("resize", handleResize);

    // Remove event listener on cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      clearInterval(interval);
    };
  }, [slider]);

  return (
    <section className=" max-w-screen my-10"  ref={sliderRef}>
      <div className="flex overflow-hidden">
      <div className="keen-slider">
        {reviews.map((review, index) => {
          return (
            <div
              className="keen-slider__slide flex justify-center items-start my-16"
              key={index}
            >
              <div className="flex flex-col italic text-[#274760] font-Poppins px-16 font-light ">
                <svg
                  width="35"
                  height="27"
                  viewBox="0 0 35 27"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M27.7371 26.672C25.3104 26.672 23.2998 25.8747 21.7051 24.28C20.1798 22.6853 19.4171 20.3973 19.4171 17.416C19.4171 14.2267 20.3184 11.072 22.1211 7.952C23.9931 4.832 26.5931 2.40533 29.9211 0.671993L32.3131 4.312C28.7078 6.808 26.5584 9.96266 25.8651 13.776C26.4891 13.4987 27.2171 13.36 28.0491 13.36C29.9904 13.36 31.5851 13.984 32.8331 15.232C34.0811 16.48 34.7051 18.0747 34.7051 20.016C34.7051 21.9573 34.0464 23.552 32.7291 24.8C31.4118 26.048 29.7478 26.672 27.7371 26.672ZM8.60109 26.672C6.17443 26.672 4.16376 25.8747 2.56909 24.28C1.04376 22.6853 0.281094 20.3973 0.281094 17.416C0.281094 14.2267 1.18243 11.072 2.98509 7.952C4.85709 4.832 7.45709 2.40533 10.7851 0.671993L13.1771 4.312C9.57176 6.808 7.42243 9.96266 6.72909 13.776C7.35309 13.4987 8.08109 13.36 8.91309 13.36C10.8544 13.36 12.4491 13.984 13.6971 15.232C14.9451 16.48 15.5691 18.0747 15.5691 20.016C15.5691 21.9573 14.9104 23.552 13.5931 24.8C12.2758 26.048 10.6118 26.672 8.60109 26.672Z"
                    fill="#307BC4"
                  />
                </svg>
                <p className="text-[1em] md:text-[24px] my-10">{review.review}</p>
                <div className="flex flex-col md:flex-row">
                  <p> {review.name}</p>
                  <p className="ml-0 mt-10 md:mt-0 md:ml-10"> {review.occupation}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      </div>
      {loaded && slider.current && (
        <div className="dots ">
          {[
            ...Array.from(
              Array(slider.current.track.details.slides.length).keys()
            ),
          ].map((idx) => {
            return (
              <button
                key={idx}
                onClick={() => {
                  slider.current?.moveToIdx(idx);
                }}
                className={"dot" + (currentSlide === idx ? " active" : "")}
              ></button>
            );
          })}
        </div>
      )}
    </section>
  );
}
