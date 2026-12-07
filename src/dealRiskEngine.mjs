/**
 * DealPulse Rovo — Deterministic Commercial Deal-Desk Risk & Policy-Drift Engine.
 * Built for Atlassian Codegeist 2026 (Apps for Business Teams + Best Rovo Agent + Best MCP App).
 */

export const REQUIRED_PLAYBOOK_SECTIONS = [
  "discount_cap_matrix",
  "limitation_of_liability",
  "payment_net_terms",
  "data_processing_addendum",
];

export function checkCommercialPolicyDrift({
  playbookSections = [],
  clausesRequested = [],
  approvedExceptionKey = "",
} = {}) {
  const present = new Set(playbookSections.map((s) => String(s).trim().toLowerCase()));
  const missingSections = REQUIRED_PLAYBOOK_SECTIONS.filter((req) => !present.has(req));

  const prohibitedWithoutLegal = ["unlimited_liability", "non_mutual_indemnity", "auto_source_escrow"];
  const unapprovedClauses = prohibitedWithoutLegal.filter(
    (c) => clausesRequested.includes(c) && !approvedExceptionKey
  );

  return {
    compliant: missingSections.length === 0 && unapprovedClauses.length === 0,
    missingSections,
    unapprovedClauses,
    policyScorePenalty: missingSections.length * 10 + unapprovedClauses.length * 20,
  };
}

export function evaluateDealApproval({
  dealKey = "REV-101",
  accountName = "Enterprise Account",
  arrUsd = 120000,
  discountPct = 10,
  paymentNetDays = 30,
  securityQuestionnaireDone = true,
  playbookSections = REQUIRED_PLAYBOOK_SECTIONS,
  clausesRequested = [],
  approvedExceptionKey = "",
} = {}) {
  if (arrUsd < 0 || discountPct < 0 || discountPct > 100 || paymentNetDays < 0) {
    throw new Error("Invalid negative or out-of-range deal financial parameters");
  }

  let score = 100;
  const blockers = [];
  const approvers = new Set(["Deal Desk"]);

  if (discountPct > 25) {
    score -= 28;
    approvers.add("VP Finance");
    blockers.push(`Discount ${discountPct}% exceeds 25% standard authority -> VP Finance escalation required`);
  } else if (discountPct > 15) {
    score -= 12;
    approvers.add("Sales Director");
  }

  if (paymentNetDays >= 90) {
    score -= 18;
    approvers.add("Credit Committee");
    blockers.push(`Payment terms Net ${paymentNetDays} exceed Net 60 ceiling -> Credit Committee review`);
  } else if (paymentNetDays > 45) {
    score -= 8;
    approvers.add("Finance Ops");
  }

  if (!securityQuestionnaireDone) {
    score -= 18;
    approvers.add("InfoSec");
    blockers.push("Missing SOC2/ISO customer security questionnaire sign-off");
  }

  const drift = checkCommercialPolicyDrift({
    playbookSections,
    clausesRequested,
    approvedExceptionKey,
  });
  score -= drift.policyScorePenalty;
  if (drift.unapprovedClauses.length > 0) {
    approvers.add("General Counsel (Legal)");
    blockers.push(`Unapproved legal redlines: ${drift.unapprovedClauses.join(", ")}`);
  }
  if (drift.missingSections.length > 0) {
    blockers.push(`Confluence Commercial Playbook missing sections: ${drift.missingSections.join(", ")}`);
  }

  const boundedScore = Math.max(0, Math.min(100, score));
  let decision = "FAST_TRACK_APPROVED";
  if (boundedScore < 55 || drift.unapprovedClauses.length > 0) {
    decision = "HOLD_ESCALATION_REQUIRED";
  } else if (boundedScore < 85 || blockers.length > 0) {
    decision = "CONDITIONAL_SIGN_OFF";
  }

  return {
    dealKey,
    accountName,
    arrUsd,
    discountPct,
    paymentNetDays,
    confidenceScore: boundedScore,
    decision,
    requiredApprovers: Array.from(approvers),
    blockers,
    policyDrift: drift,
  };
}

export function buildDealMcpToolResponse(toolName, evaluation) {
  return {
    protocol: "atlassian-rovo-mcp/v1",
    tool: toolName,
    runsOnAtlassian: true,
    externalNetworkEgress: false,
    summary: `[${evaluation.dealKey}] ${evaluation.decision} (${evaluation.confidenceScore}/100) — Approvers: ${evaluation.requiredApprovers.join(", ")}`,
    payload: evaluation,
  };
}
