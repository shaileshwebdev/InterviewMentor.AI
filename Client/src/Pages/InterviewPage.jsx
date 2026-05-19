import React, { useState } from "react";
import StepOneSetUp from "../components/StepOneSetUp";
import StepTwoInterview from "../components/StepTwoInterview";
import StepThreeReport from "../components/StepThreeReport";

const InterviewPage = () => {
  const [step, setStep] = useState(1);
  const [interviewData, setInterviewData] = useState(null);
  return (
    <div className="min-h-screen bg-gray-50">
      {step === 1 && (
        <StepOneSetUp
          onStart={(data) => {
            interviewData(data);
            setStep(2);
          }}
        />
      )}
      {step === 2 && (
        <StepTwoInterview
          interviewData={interviewData}
          onFinish={(report) => {
            setInterviewData(report);
            setStep(2);
          }}
        />
      )}
      {step === 3 && <StepThreeReport report={interviewData} />}
    </div>
  );
};

export default InterviewPage;
