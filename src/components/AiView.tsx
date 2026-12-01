import React from 'react';
import { TimboAiPanel } from './TimboAiPanel';

export const AiView: React.FC = () => {
  return (
    <main className="w-full h-[calc(100dvh-112px)] md:h-[calc(100dvh-52px)] overflow-hidden">
      <TimboAiPanel
        fullscreen
        activeSection="timbo ai"
        activeToolName="the study bench"
        toolStateSummary=""
      />
    </main>
  );
};
