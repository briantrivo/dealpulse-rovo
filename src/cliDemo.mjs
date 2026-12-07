import {
  REQUIRED_PLAYBOOK_SECTIONS,
  buildDealMcpToolResponse,
  evaluateDealApproval,
} from "./dealRiskEngine.mjs";

export function runDealDeskDemo() {
  const scenarios = [
    evaluateDealApproval({
      dealKey: "REV-101",
      accountName: "Atlas BioHealth",
      arrUsd: 95000,
      discountPct: 12,
      paymentNetDays: 30,
      securityQuestionnaireDone: true,
    }),
    evaluateDealApproval({
      dealKey: "REV-204",
      accountName: "NorthStar Freight",
      arrUsd: 240000,
      discountPct: 28,
      paymentNetDays: 90,
      securityQuestionnaireDone: true,
      clausesRequested: ["non_mutual_indemnity"],
    }),
    evaluateDealApproval({
      dealKey: "REV-309",
      accountName: "OmniCloud Bank",
      arrUsd: 360000,
      discountPct: 32,
      paymentNetDays: 90,
      securityQuestionnaireDone: false,
      playbookSections: REQUIRED_PLAYBOOK_SECTIONS.slice(0, 2),
      clausesRequested: ["unlimited_liability", "auto_source_escrow"],
    }),
  ];

  const mcpOutputs = scenarios.map((s) =>
    buildDealMcpToolResponse("evaluate-deal-approval", s)
  );
  console.log(JSON.stringify(mcpOutputs, null, 2));
  return mcpOutputs;
}

if (process.argv[1] && process.argv[1].endsWith("cliDemo.mjs")) {
  runDealDeskDemo();
}
