export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
  metric: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Consultation & Vision Brief',
    summary:
      'An in-depth studio session in DHA Lahore or online to define plot parameters, spatial aspirations, lifestyle requirements, and target investment.',
    detail: 'Site Orientation · Program Scope · Feasibility Alignment',
    metric: 'Phase 01 · Discovery',
  },
  {
    number: '02',
    title: 'Concept & Spatial Massing',
    summary:
      'Translating brief into architectural volumes, sun-path studies, circulation flow, and sculptural facade proportions before a single line is finalized.',
    detail: 'Floor Plan Zoning · 3D Massing · Elevation Studies',
    metric: 'Phase 02 · Architecture',
  },
  {
    number: '03',
    title: 'Engineering & Submission Drawings',
    summary:
      'Coordinated structural, MEP, and authority submission sets engineered for seamless DHA/LDA approvals and airtight on-site execution.',
    detail: 'Structural Calculations · MEP Coordination · Working Drawings',
    metric: 'Phase 03 · Precision',
  },
  {
    number: '04',
    title: 'Interior Architecture & Materiality',
    summary:
      'Curating marble slabs, timber profiles, custom joinery, lighting temperatures, and fixtures so exterior geometry and interior atmosphere speak one language.',
    detail: 'Stone & Millwork Schedules · Lighting Design · Custom Details',
    metric: 'Phase 04 · Curation',
  },
  {
    number: '05',
    title: 'Turnkey Construction & Handover',
    summary:
      'Disciplined site supervision, milestone quality inspections, and refined finishing through to final walkthrough and key handover.',
    detail: 'Quality Control · Milestone Audits · Key Handover',
    metric: 'Phase 05 · Realization',
  },
];
