import React from 'react';
import { Check } from 'lucide-react';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
  steps: string[];
}

export function StepIndicator({ currentStep, totalSteps, steps }: StepIndicatorProps) {
  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;
          
          return (
            <div key={stepNumber} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold
                    ${isCompleted
                      ? 'bg-green-500 text-white'
                      : isCurrent
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                    }
                    transition-colors duration-200
                  `}
                >
                  {isCompleted ? <Check size={16} /> : stepNumber}
                </div>
                <span className={`mt-2 text-sm ${isCurrent ? 'text-blue-600 font-medium' : 'text-gray-600'}`}>
                  {step}
                </span>
              </div>
              
              {index < steps.length - 1 && (
                <div
                  className={`
                    flex-1 h-1 mx-4 rounded
                    ${isCompleted ? 'bg-green-500' : 'bg-gray-200'}
                    transition-colors duration-200
                  `}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}