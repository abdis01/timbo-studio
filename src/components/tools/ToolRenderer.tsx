import React from 'react';
import type { ToolLaunchPreset } from '../../types';
import { CasCalculatorTool } from './CasCalculatorTool';
import { FunctionPlotter2DTool } from './FunctionPlotter2DTool';
import { Surface3DTool } from './Surface3DTool';
import { SetLogicLabTool } from './SetLogicLabTool';
import { Physics2DLabTool } from './Physics2DLabTool';
import { VernierMicrometerTool } from './VernierMicrometerTool';
import { DcCircuitsLabTool } from './DcCircuitsLabTool';
import { WaveOpticsTool } from './WaveOpticsTool';
import { Physics3DTool } from './Physics3DTool';
import { LogicGatesLabTool } from './LogicGatesLabTool';
import { SqlDatabaseLabTool } from './SqlDatabaseLabTool';
import { GraphTheoryTool } from './GraphTheoryTool';
import { SortingVisualizerTool } from './SortingVisualizerTool';
import { CodeLabTool } from './CodeLabTool';

interface ToolRendererProps {
  preset: ToolLaunchPreset;
  compact?: boolean;
  onStateChange?: (summary: string) => void;
}

export const ToolRenderer: React.FC<ToolRendererProps> = ({
  preset,
  compact = false,
  onStateChange,
}) => {
  switch (preset.toolId) {
    case 'cas-math':
      return (
        <CasCalculatorTool
          key={preset.expression || 'cas'}
          initialExpression={preset.expression}
          compact={compact}
          onStateChange={onStateChange}
        />
      );
    case 'plot-2d':
      return (
        <FunctionPlotter2DTool
          key={preset.expression || 'plot2d'}
          initialExpression={preset.expression}
          compact={compact}
          onStateChange={onStateChange}
        />
      );
    case 'surface-3d':
      return (
        <Surface3DTool
          key={`${preset.vector3dMode || 'revolution'}-${preset.surfaceFormula || 'default'}`}
          initialMode={preset.vector3dMode}
          initialFormula={preset.surfaceFormula}
          compact={compact}
          onStateChange={onStateChange}
        />
      );
    case 'set-logic':
      return (
        <SetLogicLabTool
          key={preset.setLogicMode || 'venn'}
          initialMode={preset.setLogicMode}
          compact={compact}
          onStateChange={onStateChange}
        />
      );
    case 'physics-2d':
      return (
        <Physics2DLabTool
          key={preset.physicsPreset || 'physics2d'}
          initialPreset={preset.physicsPreset}
          compact={compact}
          onStateChange={onStateChange}
        />
      );
    case 'vernier-lab':
      return (
        <VernierMicrometerTool
          key={preset.physicsLabTab || 'vernier'}
          initialTab={preset.physicsLabTab}
          compact={compact}
          onStateChange={onStateChange}
        />
      );
    case 'circuits-lab':
      return (
        <DcCircuitsLabTool
          key={preset.circuitsMode || 'ohms'}
          initialMode={preset.circuitsMode}
          compact={compact}
          onStateChange={onStateChange}
        />
      );
    case 'wave-optics':
      return (
        <WaveOpticsTool
          key={preset.wavePreset || 'wave'}
          initialMode={preset.wavePreset}
          compact={compact}
          onStateChange={onStateChange}
        />
      );
    case 'physics-3d':
      return (
        <Physics3DTool
          key={preset.pendulum3dMode || 'pendulum'}
          initialMode={preset.pendulum3dMode}
          compact={compact}
          onStateChange={onStateChange}
        />
      );
    case 'logic-gates':
      return (
        <LogicGatesLabTool
          key={preset.logicGatePreset || 'gates'}
          initialPreset={preset.logicGatePreset}
          compact={compact}
          onStateChange={onStateChange}
        />
      );
    case 'sql-lab':
      return (
        <SqlDatabaseLabTool
          key={preset.sqlPreset || 'sql'}
          initialQuery={preset.sqlPreset}
          compact={compact}
          onStateChange={onStateChange}
        />
      );
    case 'graph-theory':
      return (
        <GraphTheoryTool
          key={preset.graphAlgorithm || 'graph'}
          initialAlgorithm={preset.graphAlgorithm}
          compact={compact}
          onStateChange={onStateChange}
        />
      );
    case 'sorting-viz':
      return (
        <SortingVisualizerTool
          key={preset.sortingMode || 'sort'}
          initialMode={preset.sortingMode}
          compact={compact}
          onStateChange={onStateChange}
        />
      );
    case 'code-lab':
      return (
        <CodeLabTool
          key={`${preset.codeLanguage || 'python'}-${(preset.codeSnippet || '').slice(0, 20)}`}
          initialLanguage={preset.codeLanguage}
          initialCode={preset.codeSnippet}
          compact={compact}
          onStateChange={onStateChange}
        />
      );
    default:
      return null;
  }
};
