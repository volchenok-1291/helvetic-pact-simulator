export type DataType =
  | 'official_actual'
  | 'official_forecast'
  | 'industry_study'
  | 'scenario_assumption';

export type LineageGroup =
  | 'Official Federal/Cantonal'
  | 'Academic/Industry Study'
  | 'Citizen-Proposed Scenario';

export type InputNodeId = 'Payroll' | 'Taxes_VAT' | 'Health_Prem' | 'Capital_Deficit';
export type InstitutionNodeId =
  | 'BVG'
  | 'AHV'
  | 'OKP'
  | 'UVG_EO_FamZ'
  | 'IV'
  | 'EL_Social'
  | 'ALV';
export type OutputNodeId =
  | 'Pensions'
  | 'Healthcare'
  | 'Reserves_Admin'
  | 'Fam_Acc_EO'
  | 'Disability'
  | 'Social_EL'
  | 'Unemployment';

export type SankeyNodeId = InputNodeId | InstitutionNodeId | OutputNodeId;
export type FlowStage = 'input_to_institution' | 'institution_to_output';

export interface SourceRecord {
  id: string;
  institution: string;
  documentTitle: string;
  dataType: DataType;
  lineageGroup: LineageGroup;
  thematicCategory: string;
  publishedDate: string;
  dataVintage: string;
  keyFigures: string;
  url: string;
}

export interface ParameterBaseline {
  paramKey: string;
  category: string;
  labelEn: string;
  value: number;
  unit: string;
  dataType: DataType;
  sourceId: string;
}

export interface StatutoryThreshold {
  paramKey:
    | 'bvg_entry_threshold'
    | 'bvg_coordination_deduction'
    | 'bvg_min_interest_rate'
    | 'bvg_upper_mandatory_limit'
    | 'bvg_max_coordinated_salary'
    | 'bvg_min_coordinated_salary'
    | 'pillar_3a_self_employed_max'
    | 'ahv_max_annual_gross'
    | 'el_living_needs_single'
    | 'el_living_needs_couple'
    | 'el_rent_cap_single_r1'
    | 'el_rent_cap_single_r2'
    | 'el_rent_cap_single_r3'
    | 'alv_insured_salary_cap'
    | 'ahv_iv_eo_rate'
    | 'ahv_non_employed_min'
    | 'skos_basic_need_monthly';
  effectiveFromYear: number;
  value: number;
  unit: string;
  notes: string;
  sourceId: string;
}

export interface SankeyLink {
  stage: FlowStage;
  source: SankeyNodeId;
  target: SankeyNodeId;
  value: number;
  sourceId: string;
}

export interface PrimaryLevers {
  highWageAiDisplacementPct: number; // 0 to 100
  midWageAutomationPct: number;      // 0 to 100
  healthcareInflationPct: number;    // -20 to +40 (0 = baseline trajectory)
  corporateProfitCapturePct: number; // 0 to 100 (standalone baseline capture when Five-Pillar CIT capture is off)
  retrainingRetentionPct: number;    // 0 to 100
  pact2ExecutionPct: number;         // 0 to 100 (single source of truth for Pact 2.0 Waves 1-3)
}

export interface AdvancedStatutoryParams {
  use2027Thresholds: boolean;
  alvCapChf: number;
  skosIntakePct: number; // default 60
  dcPowerTwh: number;    // 2.1 to 7.0
}

export type PolicyPackageGroup = 'five_pillar' | 'pact_2_0' | 'standalone';

export interface PolicyEventConfig {
  id: string;
  templateKey: string;
  name: string;
  packageGroup: PolicyPackageGroup;
  enabled: boolean;
  startYear: number; // 2027..2035
  rateParam: number; // Editable primary rate/execution/TWh parameter
  customYieldBn?: number;
  sourceId: string;
}

export type PresetId =
  | 'baseline'
  | 'high_disruption'
  | 'five_pillar'
  | 'pact_2_0'
  | 'custom';

export type CoordMode = 'flat' | 'prorated' | 'percent20';
export type HousingHorizon = '2027_2030' | '2035_2045';

export interface SurgicalPolicyModules {
  autoArt46: boolean;            // false = Opt-in (~15%), true = Automatic via AHV-Ausgleichskasse (95% > CHF 23,040)
  coordMode: CoordMode;          // 'flat' | 'prorated' | 'percent20'
  alvBvgCreditRate: number;      // 0..10 (% of insured salary during ALV / retraining)
  vestedEquityDefault: boolean;  // false = 0.75% cash yield, true = 4.5% nominal global equity yield
  subjektBudget: number;         // 0..2.5 CHF Bn/yr (0-yr lag, 95% targeting efficiency)
  coopBudget: number;            // 0..2.5 CHF Bn/yr (10-15 yr ramp, 60% targeting, 35% cantonal opportunity cost)
}

export interface ScenarioConfig {
  schemaVersion: 1;
  presetId: PresetId;
  selectedYear: number; // 2025..2035
  levers: PrimaryLevers;
  advanced: AdvancedStatutoryParams;
  policyModules: SurgicalPolicyModules;
  events: PolicyEventConfig[];
}

export interface InstitutionBalance {
  institution: InstitutionNodeId;
  inflow: number;
  outflow: number;
  diff: number;
}

export interface AnnualFlowResult {
  year: number;
  links: SankeyLink[];
  totalVolumeBn: number;
  inputs: Record<InputNodeId, number>;
  institutions: Record<InstitutionNodeId, number>;
  outputs: Record<OutputNodeId, number>;
  payrollSharePct: number;
  capitalPressurePct: number;
  netFiscalGapBn: number; // Negative = drawdown/deficit pressure; Positive = surplus
  ahvReserveBalanceBn: number;
  institutionBalances: InstitutionBalance[];
}

export interface StressTestResult {
  workforceBase: number;
  displacedJobs: number;
  blendedWageChf: number;
  lostAnnualWagesBn: number;
  peakSqueezeBn: number;
  permanentStructuralGapBn: number;
  ahvReserveExhaustionYear: number | null;
}

export interface WaterfallStep {
  id: string;
  label: string;
  valueBn: number;
  cumulativeBn: number;
  kind: 'start' | 'policy' | 'end';
  packageGroup?: PolicyPackageGroup;
  sourceId: string;
}

export interface InsuredSalaryInput {
  grossIncome: number;
  jobsCount?: number;
  pensum?: number; // 0..1, default 1
  autoArt46: boolean;
  coordMode: CoordMode;
  use2027Thresholds?: boolean;
  capMandatory?: boolean;
}

export interface BvgCliffInput {
  displacementAge: number;     // 35..58, default 45
  annualSalaryChf: number;     // 60000..220000, default 135000
  currentBalanceChf: number;   // default 220000
  useSuperMandatory22: boolean;// false = statutory 15%/18%, true = 22%
  vestedReturnPct: number;     // fallback when vestedEquityDefault is omitted
  realFundReturnPct: number;   // default 2.0
  portableBvgEnabled?: boolean; // legacy test compatibility
  use2027Thresholds: boolean;  // 2026 vs 2027 thresholds
  jobsCount?: number;
  pensum?: number;
  autoArt46?: boolean;
  coordMode?: CoordMode;
  alvBvgCreditRate?: number;
  vestedEquityDefault?: boolean;
}

export interface HousingImpactInput {
  yearsElapsed: number;
  subjektBudget: number;
  coopBudget: number;
}

export interface HousingImpactResult {
  coopMaturity: number;
  subjektEffectiveRelief: number;
  coopEffectiveRelief: number;
  totalEffectiveRelief: number;
  coopOpportunityCost: number;
  netFiscalCost: number;
}

export type CohortId =
  | 'mid_career_renters'
  | 'fragmented_gig_pivots'
  | 'locked_out_graduates'
  | 'late_career'
  | 'homeowners'
  | 'freelance_and_coop_tenants';

export interface CohortDefinition {
  id: CohortId;
  weight: number;
  baseBvgMult: number;
  rentMult: number;
}

export interface CohortExposureRow {
  id: CohortId;
  weight: number;
  workers: number;
  bvgMult: number;
  rentMult: number;
}

export interface CohortExposureResult {
  rows: CohortExposureRow[];
  aggregateBvgExposure: number;
  aggregateRentExposure: number;
  multiJobUptakePct: number;
  delayedElSavingsBn: number;
}

export interface BvgProjectionPoint {
  age: number;
  uninterruptedChf: number;
  displacedVestedChf: number;
  portableBvgChf: number;
}

export interface BvgCliffResult {
  points: BvgProjectionPoint[];
  uninterruptedAt65Chf: number;
  displacedVestedAt65Chf: number;
  portableBvgAt65Chf: number;
  capitalLossChf: number;
  recoveredByPortableChf: number;
  annualAnnuityLossChf: number; // at 6.8% conversion reference
  coordinatedSalaryChf: number;
}

export interface CareSafetyInput {
  quereinstiegTrainees: number;     // e.g. 2500
  cantonGrantMonthlyChf: number;    // 500..700
  exoskeletonGrantPct: number;      // 0..100 (50% BG BAU benchmark)
  adoptingFirmsPct: number;         // 0..100
}

export interface CareSafetyResult {
  obsanDemandLow: number;
  obsanDemandHigh: number;
  obsanDomesticGrads: number;
  obsanGapMidpoint: number;
  age40RetentionPct: number;
  annualIncomeShockChf: number;
  suvaOccupationalCases: number;
  suvaOccupationalPayoutsBn: number;
  preventedCases: number;
  savedPayoutsMChf: number;
}
