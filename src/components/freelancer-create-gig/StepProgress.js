"use client";

import { Check } from "lucide-react";
import { WIZARD_STEPS } from "./createGigData";

export default function StepProgress({ currentStep, onStepClick, completedSteps = [] }) {
  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-xs overflow-x-auto">
      <div className="flex items-center justify-between min-w-[620px]">
        {WIZARD_STEPS.map((step, idx) => {
          const isCurrent = step.id === currentStep;
          const isCompleted = completedSteps.includes(step.id) || step.id < currentStep;
          const isClickable = isCompleted || step.id <= currentStep + 1;

          return (
            <div key={step.id} className="flex-1 flex items-center">
              {/* Step Item */}
              <button
                type="button"
                disabled={!isClickable}
                onClick={() => onStepClick(step.id)}
                className={`flex items-center gap-3 text-left transition-all ${
                  isClickable ? "cursor-pointer" : "cursor-not-allowed opacity-60"
                }`}
              >
                {/* Number / Check circle */}
                <div
                  className={`h-9 w-9 sm:h-10 sm:w-10 rounded-2xl flex items-center justify-center text-xs sm:text-sm font-bold transition-all shadow-2xs ${
                    isCurrent
                      ? "bg-violet-600 text-white ring-4 ring-violet-500/20 shadow-md shadow-violet-500/25"
                      : isCompleted
                      ? "bg-emerald-500 text-white"
                      : "bg-slate-100 text-slate-500 border border-slate-200"
                  }`}
                >
                  {isCompleted && !isCurrent ? (
                    <Check className="w-4 h-4 stroke-[3]" />
                  ) : (
                    <span>{step.id}</span>
                  )}
                </div>

                {/* Text Label */}
                <div className="hidden sm:block">
                  <p
                    className={`text-xs sm:text-sm font-bold leading-tight font-sans ${
                      isCurrent
                        ? "text-violet-700 font-extrabold"
                        : isCompleted
                        ? "text-slate-800"
                        : "text-slate-400"
                    }`}
                  >
                    {step.title}
                  </p>
                  <p className="text-[10px] text-slate-400 font-sans mt-0.5">
                    {step.subtitle}
                  </p>
                </div>
              </button>

              {/* Connecting Line between steps */}
              {idx < WIZARD_STEPS.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-3 sm:mx-4 transition-colors ${
                    step.id < currentStep
                      ? "bg-emerald-500"
                      : "bg-slate-200"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
