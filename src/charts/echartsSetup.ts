import * as echarts from 'echarts/core';
import { BarChart, LineChart, SankeyChart, TreeChart } from 'echarts/charts';
import {
  GridComponent,
  LegendComponent,
  TooltipComponent,
} from 'echarts/components';
import { CanvasRenderer, SVGRenderer } from 'echarts/renderers';
import type { SankeyNodeId } from '../engine/types';

echarts.use([
  SankeyChart,
  LineChart,
  BarChart,
  TreeChart,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  CanvasRenderer,
  SVGRenderer,
]);

export { echarts };

/**
 * Strict Entity Colors from AGENTS.md — consistent across all views.
 */
export const ENTITY_COLORS: Record<SankeyNodeId, string> = {
  // Inputs
  Payroll: '#1A73E8',
  Taxes_VAT: '#D93025',
  Health_Prem: '#0F8B78',
  Capital_Deficit: '#D97706',
  // Institutions
  BVG: '#1A73E8',
  AHV: '#D93025',
  OKP: '#0F8B78',
  UVG_EO_FamZ: '#4F46E5',
  IV: '#9333EA',
  EL_Social: '#EA580C',
  ALV: '#0891B2',
  // Outputs
  Pensions: '#1A73E8',
  Healthcare: '#0F8B78',
  Reserves_Admin: '#64748B',
  Fam_Acc_EO: '#4F46E5',
  Disability: '#9333EA',
  Social_EL: '#EA580C',
  Unemployment: '#0891B2',
};

export const NODE_COLUMN_ORDER: SankeyNodeId[] = [
  // Col 1 (Inputs)
  'Payroll',
  'Taxes_VAT',
  'Health_Prem',
  'Capital_Deficit',
  // Col 2 (Institutions)
  'BVG',
  'AHV',
  'OKP',
  'UVG_EO_FamZ',
  'IV',
  'EL_Social',
  'ALV',
  // Col 3 (Outputs)
  'Pensions',
  'Healthcare',
  'Reserves_Admin',
  'Fam_Acc_EO',
  'Disability',
  'Social_EL',
  'Unemployment',
];
