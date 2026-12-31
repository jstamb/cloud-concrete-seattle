// Planning prompts belong on service pages even without a documented client result.
const worksheets = {
  driveway: 'concrete-driveways-seattle',
  access: 'concrete-contractor-seattle',
  patio: 'seattle-concrete-patio',
  path: 'concrete-seattle',
  drainage: 'seattle-concrete-contractors',
  finish: 'stamped-concrete-seattle',
  bids: 'concrete-companies-seattle',
  verification: 'concrete-contractors-seattle',
  repair: 'expert-concrete-contractors',
} as const;

function note(worksheet: keyof typeof worksheets, question: string, detail: string, label: string) {
  return { question, detail, label, href: `/case-studies/${worksheets[worksheet]}-case-study-results/` };
}

export const estimateNotes: Record<string, ReturnType<typeof note>> = {
  'concrete-driveways': note('driveway', 'Does the price include the apron?', 'Ask for a sketch showing where work on the private driveway ends. Have the estimator mark the sidewalk crossing, curb and any public work separately.', 'Measure a driveway and its apron'),
  'concrete-patios': note('patio', 'How much room will the chairs need?', 'Mark the table, chairs and route from the back door to the gate. Ask for the cost of widening a single edge alongside the cost of a larger rectangle.', 'Test a patio layout'),
  'concrete-foundations': note('verification', 'Who is responsible for each inspection?', 'Bring your current plans. Confirm the company responsible for excavation, forms, concrete placement, inspections and any corrections before backfill.', 'Check your contracting team'),
  'concrete-retaining-walls': note('drainage', 'Where will the water behind the wall go?', 'Bring a photo of the slope after rainfall. Ask who designs and documents drainage and what the bid allows for the outlet, permits and access.', 'Make a rainwater record'),
  'garage-floors': note('bids', 'Which repairs are included before finishing?', 'Ask the estimator to mark cracks, joints, stains and height differences at the door. Compare the cost of preparation with the cost of the new finish.', 'Reconcile line items'),
  'concrete-sidewalks': note('path', 'Where does the walkway meet the sidewalk?', 'Measure private walks and landings separately. Ask the crew to mark the public panels and confirm who handles any city approvals.', 'Measure a turn and landing'),
  'exposed-aggregate': note('finish', 'What will the aggregate look like in daylight?', 'Review the stone color, exposure depth and border against a physical sample. Record the sealer and maintenance terms alongside the finish selection.', 'Keep a finish record'),
  'commercial-concrete': note('access', 'Which routes must stay open during construction?', 'Draw the loading docks, tenant entrances and vehicle paths on the site plan. Ask for a phase schedule with access and reopening requirements for each section.', 'Document access constraints'),
  'concrete-repair': note('repair', 'Can this slab take a resurfacing overlay?', 'Surface wear, a raised edge and standing water may need different work. Ask which panels can stay, how the crew will assess the existing surface and what would change the recommendation. Compare the square footage of preparation, removal and new work separately.', 'Compare resurfacing, partial repair and replacement'),
  'concrete-leveling': note('drainage', 'Why has the panel moved?', 'Mark the height change at each end of the joint. Tell the estimator when you first noticed it and where runoff collects. Ask which part of the quote addresses the cause.', 'Track water at a low spot'),
  'pool-decks': note('finish', 'How will the finish meet the coping?', 'Review a sample next to the pool edge. Ask about wet footing, the drain covers, access to equipment and what work around the coping is included.', 'Compare samples and edges'),
  'concrete-slabs': note('access', 'How will the crew reach the slab?', 'Bring dimensions, the intended use and a photo of the approach. Ask the estimator to list equipment, site preparation and restoration separately from the pour.', 'Sketch the delivery route'),
  'decorative-concrete': note('finish', 'Which features are part of the sample price?', 'Confirm the base color, accents, cuts, border and sealer. Keep a written sample reference so a change in one detail can be priced on its own.', 'Write a finish specification'),
  'concrete-curbing': note('path', 'How many linear feet of edging do you need?', 'Trace the proposed line with a garden hose and measure it in sections. Two runs of 28 and 36 feet total 64 feet. Subtract two 3-foot path openings for 58 feet of curbing. Ask the estimator to price straight runs, curves, starts and stops separately from any paved walkway.', 'Measure adjacent walkways separately'),
  'broom-finish-concrete': note('finish', 'Which way will the broom lines run?', 'Mark the direction on the sketch. Compare samples at a similar scale, including the edge treatment, transitions and appearance when wet.', 'Record finish choices'),
  'polished-concrete': note('bids', 'How much preparation is in the polishing price?', 'Identify coatings, adhesive residue, patch locations and transitions. Ask for a test area and a separate rate for extra preparation before approving the full floor.', 'Compare inclusions'),
  'concrete-sealing': note('bids', 'What work comes before the new sealer?', 'Bring any previous product label or invoice. Ask which cleaning, existing sealer removal and sample applications are included, and when you can use the surface again.', 'Compare preparation costs'),
  'colored-concrete': note('finish', 'Which sample will the crew use as a reference?', 'Keep the product name, color code, finish and sealer together. Ask to view a physical sample outside beside the existing siding and paving.', 'Compare color samples'),
  'concrete-steps': note('path', 'Where do the steps begin and end?', 'Photograph the upper threshold and lower landing. Ask the estimator which landings, railings and adjoining walkways are included and who confirms the design requirements.', 'Map landings and paths'),
  'stamped-concrete': note('finish', 'Where will the pattern meet the border?', 'Bring a sketch of the edges and any columns or drains. Ask to see a layout showing pattern repeats, cuts and joints before you sign off on the finish.', 'Work through a sample pattern'),
};
