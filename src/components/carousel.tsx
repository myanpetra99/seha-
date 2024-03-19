'use client'
import { useKeenSlider } from 'keen-slider/react';
import 'keen-slider/keen-slider.min.css';
import Image from 'next/image';
import React, { useEffect, useState, useRef } from 'react';

const animation = { duration: 2000, easing: (t: number) => t }

const CarouselComponent: React.FC = () => {
    const [isMobile, setIsMobile] = useState(false);
    const sliderContainerRef = useRef<HTMLDivElement>(null);
    const [sliderRef, slider] = useKeenSlider<HTMLDivElement>({
      loop: true,
      mode: 'free-snap',
      renderMode: "performance",
      breakpoints: {
        "(min-width: 400px)": {
          slides: { perView: 2, spacing: 5 },
        },
        "(min-width: 1000px)": {
          slides: { perView: 3, spacing: 10 },
        },
      },
      slides: { perView: 1 },
    });
  
    // Listen for resize events
    useEffect(() => {
        const interval = setInterval(() => {
        if (slider?.current) {
        }
            slider?.current?.next()
          }, 2000)
      
         
        
      const handleResize = () => {
        // Update the state based on the window width
        setIsMobile(window.innerWidth < 768);
      };
  
      // Set the initial state based on the current window width
      handleResize();
  
      // Add event listener
      window.addEventListener('resize', handleResize);
  
      // Remove event listener on cleanup
      return () => 
      {window.removeEventListener('resize', handleResize)
      clearInterval(interval)
    };

    }, [slider]);

  return (
    <section className="flex overflow-hidden max-w-screen" ref={isMobile ? sliderRef : sliderContainerRef}>
      <div className="keen-slider">
        <div className="keen-slider__slide flex justify-center items-center">
          <Image src="/bpjs.png" alt="bpjs icon" width={150} height={150} />
        </div>
        <div className="keen-slider__slide flex justify-center items-center">
          <Image src="/satuseha.png" alt="satuseha icon" width={150} height={150} />
        </div>
        <div className="keen-slider__slide flex justify-center items-center">
          <Image src="/kemenkes.png" alt="kemenkes icon" width={150} height={150} />
        </div>
        <div className="keen-slider__slide flex justify-center items-center">
          <Image src="/dinkes.png" alt="dinkes icon" width={50} height={50} />
        </div>
        <div className="keen-slider__slide flex justify-center items-center">
          <Image src="/snomed.png" alt="snomed icon" width={100} height={100} />
        </div>
        <div className="keen-slider__slide flex justify-center items-center">
          <Image src="/fhir.png" alt="fhir icon" width={100} height={100} />
        </div>
      </div>
    </section>
  );
};

export default CarouselComponent;
