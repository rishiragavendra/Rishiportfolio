/* ------------------------------------------------------------------
   CASE STUDIES. The key is the project's name in content.js.
   Everything here comes from the project's own README or live site.
   Leave a field out and it does not show. role: say what YOU did.
------------------------------------------------------------------- */
export const CASES = {
  'EXIT': {
    role: 'I built the entire website myself.',
    problem: 'Phone and passkey sign-in makes a crypto wallet easy to start, but it raises a harder question: what happens to your money if the service that made it easy disappears?',
    solution: 'EXIT treats recovery as something you prove, not something you are promised. A second app on a separate origin, with its own passkey, can withdraw funds without the main app or its API. Rehearsing that exit on chain is what unlocks a higher spending limit.',
    features: ['Sign up and pay with a phone number and a device passkey, with no seed phrase', 'An independent Exit Portal that talks to the chain directly', 'An on-chain recovery drill that raises the daily limit from 25 to 250 test USDC for 90 days', 'A "kill the app" demo that stops the main app and API, then withdraws anyway'],
    engineering: ['ERC-4337 smart accounts that validate P-256 WebAuthn signatures', 'Spending policy enforced in the contract, not in the interface', 'Phone recovery is delayed and can be cancelled by an existing key', 'Published threat model, security report and test report'],
    status: 'Testnet prototype built for Code Relay 5.0. Its test report of 12 December 2026 records 54 passing tests across contracts, SDK, API and browser. The contracts have not been independently audited.',
    stack: ['TypeScript', 'React', 'Solidity', 'Foundry', 'viem', 'Hono', 'PostgreSQL', 'Playwright']},
  'Honey Chain': {
    role: 'I built the entire website myself.',
    problem: 'Honey is easy to adulterate with sugar syrup and hard to check once it is in a jar. Buyers have to trust the label.',
    solution: 'BeeSure records each batch from hive to shelf. Hive readings, lab results and every custody handover are tied to a smart contract, and a QR scan shows the buyer the full history without a login.',
    features: ['Hive monitoring for sound, weight, temperature and humidity', 'Lab records for sugar adulteration, HMF, moisture and pollen, with a 0 to 100 quality score', 'QR verification with three outcomes: verified, suspicious or recalled', 'Installable web app with a camera scanner'],
    engineering: ['Role-gated custody in Solidity with OpenZeppelin AccessControl', 'Batch splitting and merging that keep the full ancestry', 'A mass-balance check, so nobody can package more honey than was harvested', 'A tamper demo that shows verification fail when the database no longer matches the chain'],
    status: 'Live demo. The repository includes 33 automated tests.',
    stack: ['Solidity', 'Hardhat', 'OpenZeppelin', 'TypeScript', 'Node.js', 'IoT', 'PWA']},
  'Green Grid Allocator': {
    problem: 'Solar and wind come and go, and city demand does not wait for them. A grid has to decide every hour what to run, and in what order.',
    solution: 'A dispatch simulator that forecasts demand and renewable output each hour, then uses renewables first, battery second and fossil plants last, ordered by cost.',
    features: ['Web dashboard and a terminal simulator', 'Controls for weather, demand and the generation fleet', 'Model comparison panel that reads the saved benchmark', 'Save, load, import and export of the grid state'],
    engineering: ['41 features: cyclical time, 24-hour and 168-hour lags, and rolling means', 'Chronological 70/15/15 split with no shuffling, so the future never leaks into training', 'Models are chosen on the validation period, not the test period', 'One shared pipeline for training and inference, so features cannot drift apart'],
    status: 'Live. Demand is forecast from real 2017 data for Tetouan. Solar and wind targets are synthetic, and the README says so.',
    stack: ['Python', 'XGBoost', 'scikit-learn', 'FastAPI']},
  'The Pink Citadel': {
    problem: 'Season averages hide what matters in an auction: who performs when the match is on the line.',
    solution: 'A pressure model scores every delivery by how much it could swing the result, then rates players on what they do in those moments. The output is an auction shortlist for Rajasthan Royals.',
    features: ['867 matches and 200,961 deliveries from 2022 to 2026', 'Ratings for 117 batters and 120 bowlers', 'Player comparison, auction lists and a published methodology'],
    engineering: ['Win-probability models validated one season at a time, always out of season', 'Shrinkage, so one great spell cannot dominate a rating', '1,000 bootstrap runs per player for 90% intervals', 'Sensitivity tables that show how rankings move when assumptions change'],
    status: 'Live. The methodology page states that pressure performance is only moderately repeatable, and shows the uncertainty.',
    stack: ['Win-probability modelling', 'Gradient boosting', 'Bootstrap analysis', 'Dashboard']},
  'MandateTrail': {
    problem: 'An AI agent that can pay invoices can be tricked. A poisoned document in one session can quietly change who gets paid in the next.',
    solution: 'A sandbox where every payment has to match a signed mandate, every field remembers where it came from, and a person approves the exact payload that runs.',
    features: ['Ed25519-signed mandates with limits, expiry and revocation', 'A lineage graph that traces each field back to its source', 'Single-use approvals tied to one exact payload', 'A security lab with ten attack and seven benign scenarios'],
    engineering: ['Deterministic policy checks before anything runs, then checked again at execution', 'Hash-chained, individually signed audit records that can be exported and verified', 'Budget updates tested against a real two-connection race', 'Agent tools through the MCP SDK, plus a REST gateway'],
    status: 'Live as a shared public demo. Synthetic data and simulated payments only.',
    stack: ['Python', 'Next.js', 'PostgreSQL', 'SQLite', 'MCP', 'Docker']},
  'CareGuard': {
    problem: 'In an emergency the closest hospital is not always the right one. It may have no ICU bed, no free scanner or a queue at the door.',
    solution: 'CareGuard scores every hospital on seven objectives, sends the ambulance to the most suitable one and alerts the team before the patient arrives.',
    features: ['Separate views for patients, ambulance crews, hospitals and coordinators', 'Live updates over WebSocket, with polling as a fallback', 'What-if simulation that finds the hospital that would become the bottleneck'],
    engineering: ['Every recommendation shows its sub-scores, weights and reasons', 'Demand and capacity are projected ahead, not read as a snapshot', 'Falls back to rule-based scoring if the machine learning library is missing'],
    status: 'Decision-support prototype on synthetic patient data. It does not replace clinical judgement.',
    stack: ['Python', 'Starlette', 'scikit-learn', 'NumPy', 'WebSocket', 'JavaScript']},
  'METRA': {
    problem: 'Testing a weighing instrument against OIML R 76 often means spreadsheets, repeated typing and report templates that drift apart.',
    solution: 'A platform that carries an instrument from factory tests to the accredited lab, runs the calculations on a versioned rules engine and generates the report.',
    features: ['Maximum permissible error for accuracy classes I to IIII', 'Weighing, repeatability, eccentricity, zero-setting and creep tests', 'Reports in PDF, Word and JSON, with QR verification', 'A digital passport for each instrument'],
    engineering: ['Released reports stay locked to the rule version they were made with', 'Five separate roles and an append-only audit trail that asks for a reason', 'Evidence files stored by their SHA-256 hash', 'Signed packages between factory and laboratory'],
    status: 'Built for Smart India Hackathon 2026, problem statement SIH26035.',
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker', 'ReportLab']},
  'CredEcho': {
    problem: 'Many small businesses have no credit history, so banks cannot score them and will not lend.',
    solution: 'CredEcho scores a business from its digital footprint, such as GST, UPI and cash flow, and explains every decision in a downloadable health card.',
    features: ['A 0 to 100 score across ten dimensions', 'Approve, approve with conditions or reject, each with reasons', 'What-if simulation for loan officers'],
    engineering: ['XGBoost model with SHAP-style factor explanations', 'FastAPI service with JWT roles, PostgreSQL and Redis', 'The whole stack starts with one Docker command'],
    status: 'Built for the IDBI Hackathon, Track 03. Trained on synthetic data, and the GST, UPI and account connectors are mocks.',
    stack: ['XGBoost', 'FastAPI', 'Next.js', 'PostgreSQL', 'Redis', 'Docker']},
  'Green Grid Desktop': {
    problem: 'The web simulator needed Python and a browser. This version runs as one native desktop app and keeps its own history.',
    solution: 'A Java rebuild of the grid with its own dispatch engine, an embedded database and a window for every part of the system.',
    features: ['Replays real city demand and weather hour by hour', 'What-if scenarios such as a heatwave or retiring coal', 'Dispatch history with CSV export', 'A built-in SQL console'],
    engineering: ['The SQL console uses a separate read-only connection and accepts a single SELECT or WITH statement', 'Datasets load through batched inserts in one transaction', 'Scenarios run on cloned grids, so they never touch the live one'],
    status: 'Desktop app. Needs JDK 21 or newer.',
    stack: ['Java', 'Swing', 'JDBC', 'SQLite']},
};
