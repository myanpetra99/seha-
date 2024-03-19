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
      <div className="flex items-center justify-center">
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
                  className={`flex items-center justify-center h-5 w-5 md:h-12 md:w-12 rounded-full z-10 relative transition duration-500 ${
                    index <= currentStep
                      ? "bg-[#307BC4] text-white"
                      : "bg-[#CFDEED]"
                  }`}
                >
                  <p
                    className={`text-center font-Poppins text-balance mt-24 md:mt-44 text-[11px] md:text-[1em] ${
                      index == currentStep ? "text-black" : "text-[#CFDEED]"
                    }`}
                  >
                    {step.label}
                  </p>
                </div>
              </div>
              {index !== steps.length - 1 && (
                <div
                  className={`h-1 md:h-5 w-full transition duration-500 rounded-full -mx-5 relative z-0 ${
                    index < currentStep ? "bg-[#307BC4]" : "bg-[#CFDEED]"
                  }`}
                ></div>
              )}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 border-2 items-center border-[#307BC4] p-11 md:p-20 rounded-3xl mt-24 md:mt-44">
      <Image src={steps[currentStep].img} alt="image"  width={500} height={500} className="rounded-xl transition duration-500"/>
      <h2 className="md:ml-16 mt-5 md:mt-0 transition duration-500 font-Poppins text-[#274760] text-[1em] ">{steps[currentStep].content}</h2>
      </div>
    </div>
  );
}
