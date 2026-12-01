import React from 'react';
import { TimboAiPanel } from './TimboAiPanel';

export const AiView: React.FC = () => {
  return (
    <main className="w-full pb-20 md:pb-12">
      <section className="max-w-[980px] mx-auto px-4 sm:px-6 pt-6 md:pt-10">
        <div className="h-[calc(100vh-190px)] min-h-[420px]">
          <TimboAiPanel
            activeSection="timbo ai"
            activeToolName="the study bench"
            toolStateSummary=""
          />
        </div>
      </section>
    </main>
  );
};
