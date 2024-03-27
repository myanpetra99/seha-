"use client";
import React, { useState } from "react";
import { CheckIcon } from "@heroicons/react/24/solid";
import Image from "next/image";

interface Step {
  label: string;
  content: string;
  img: string;
}

interface StepperProps {
  steps: Step[];
}

export default function Stepper({ steps }: StepperProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const handleStepClick = (index: number) => {
    setCurrentStep(index);
  };

  return (
    <div>
      <div className="flex items-center justify-center md:px-5">
        {steps.map((step, index) => {
          return (
            <div
              key={index}
              className={`flex items-center  ${
                index === steps.length - 1 ? "" : "w-full"
              }`}
              onClick={() => handleStepClick(index)}
              style={{ cursor: "pointer" }}
            >
              <div>
                <div
                  className={`flex items-center justify-center h-5 w-5 md:h-[2.5vw] md:w-[2.5vw] rounded-full z-10 relative transition duration-500 ${
                    index <= currentStep
                      ? "bg-[#307BC4] text-white"
                      : "bg-[#CFDEED]"
                  }`}
                >
                  <p
                    className={`text-center font-Poppins text-balance mt-[30vw] md:mt-52 text-[2.5vw] md:text-[1.1em] ${
                      index == currentStep ? "text-[#092949]" : "text-[#CFDEED]"
                    }`}
                  >
                    {step.label} {step.label.split(" ").length < 5 ? <><br></br> <br></br> <br></br> </> : null}
                  </p>
                </div>
              </div>
              {index !== steps.length - 1 && (
                <div
                  className={`h-1 md:h-[1vw]  w-full transition duration-500 rounded-full -mx-5 relative z-0 ${
                    index < currentStep ? "bg-[#307BC4]" : "bg-[#CFDEED]"
                  }`}
                ></div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-col md:flex-row border-2 items-center border-[#307BC4] p-5 md:p-16 rounded-3xl mt-44 md:mt-56">
      <Image src={steps[currentStep].img} alt="image"  width={400} height={400} className="rounded-xl transition duration-500 md:w-[30vw] w-[40vw]"/>
      <h2 className="md:ml-16 mt-5 md:mt-0 transition duration-500 font-Poppins text-[#274760] text-[0.9em] md:text-[1.5vw] leading-relaxed">{steps[currentStep].content}</h2>
      </div>
    </div>
  );
}
