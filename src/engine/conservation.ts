import type {
  InstitutionBalance,
  InstitutionNodeId,
  SankeyLink,
} from './types';

export const ALL_INSTITUTIONS: InstitutionNodeId[] = [
  'BVG',
  'AHV',
  'OKP',
  'UVG_EO_FamZ',
  'IV',
  'EL_Social',
  'ALV',
];

const EPSILON = 0.001;

/**
 * Enforces non-negative Sankey link values (omitting <= 0.001) and strict
 * per-institution flow conservation. If inflows exceed outflows (surplus),
 * Capital_Deficit inflow is clamped down to 0 first and any remaining surplus
 * is routed into Reserves_Admin outflow. If outflows exceed inflows, the gap
 * is funded via Capital_Deficit inflow.
 */
export function balanceAndClampLinks(rawLinks: SankeyLink[]): SankeyLink[] {
  // Aggregate duplicate (stage, source, target) links and clamp >= 0
  const linkMap = new Map<string, SankeyLink>();
  for (const link of rawLinks) {
    const val = Math.max(0, link.value);
    const key = `${link.stage}|${link.source}|${link.target}`;
    const existing = linkMap.get(key);
    if (existing) {
      existing.value += val;
    } else {
      linkMap.set(key, { ...link, value: val });
    }
  }

  for (const inst of ALL_INSTITUTIONS) {
    const inflows = Array.from(linkMap.values()).filter(
      (l) => l.stage === 'input_to_institution' && l.target === inst,
    );
    const outflows = Array.from(linkMap.values()).filter(
      (l) => l.stage === 'institution_to_output' && l.source === inst,
    );

    const sumIn = inflows.reduce((acc, l) => acc + l.value, 0);
    const sumOut = outflows.reduce((acc, l) => acc + l.value, 0);
    const diff = sumIn - sumOut;

    if (Math.abs(diff) <= 0.0001) {
      continue;
    }

    if (diff > 0) {
      // Surplus: first reduce Capital_Deficit inflow down to 0
      const capKey = `input_to_institution|Capital_Deficit|${inst}`;
      const capLink = linkMap.get(capKey);
      let remainingSurplus = diff;
      if (capLink && capLink.value > 0) {
        const reduction = Math.min(capLink.value, remainingSurplus);
        capLink.value = Math.max(0, capLink.value - reduction);
        remainingSurplus -= reduction;
      }
      // Route any remaining surplus into Reserves_Admin outflow
      if (remainingSurplus > 0.0001) {
        const resKey = `institution_to_output|${inst}|Reserves_Admin`;
        const resLink = linkMap.get(resKey);
        if (resLink) {
          resLink.value += remainingSurplus;
        } else {
          linkMap.set(resKey, {
            stage: 'institution_to_output',
            source: inst,
            target: 'Reserves_Admin',
            value: remainingSurplus,
            sourceId: 'compenswiss-2025',
          });
        }
      }
    } else {
      // Deficit: outflows > inflows -> fund via Capital_Deficit inflow
      const deficit = -diff;
      const capKey = `input_to_institution|Capital_Deficit|${inst}`;
      const capLink = linkMap.get(capKey);
      if (capLink) {
        capLink.value += deficit;
      } else {
        linkMap.set(capKey, {
          stage: 'input_to_institution',
          source: 'Capital_Deficit',
          target: inst,
          value: deficit,
          sourceId: 'compenswiss-2025',
        });
      }
    }
  }

  return Array.from(linkMap.values())
    .map((l) => ({ ...l, value: Math.round(l.value * 1000) / 1000 }))
    .filter((l) => l.value > EPSILON);
}

export function computeInstitutionBalances(links: SankeyLink[]): InstitutionBalance[] {
  return ALL_INSTITUTIONS.map((institution) => {
    const inflow = links
      .filter((l) => l.stage === 'input_to_institution' && l.target === institution)
      .reduce((acc, l) => acc + l.value, 0);
    const outflow = links
      .filter((l) => l.stage === 'institution_to_output' && l.source === institution)
      .reduce((acc, l) => acc + l.value, 0);
    return {
      institution,
      inflow: Math.round(inflow * 1000) / 1000,
      outflow: Math.round(outflow * 1000) / 1000,
      diff: Math.round((inflow - outflow) * 1000) / 1000,
    };
  });
}

export function verifyFlowConservation(
  links: SankeyLink[],
  tolerance = 0.01,
): { valid: boolean; maxDiff: number; balances: InstitutionBalance[] } {
  const balances = computeInstitutionBalances(links);
  const maxDiff = balances.reduce((m, b) => Math.max(m, Math.abs(b.diff)), 0);
  const hasNegative = links.some((l) => l.value < 0);
  return {
    valid: !hasNegative && maxDiff <= tolerance,
    maxDiff,
    balances,
  };
}
