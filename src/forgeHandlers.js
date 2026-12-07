import {
  buildDealMcpToolResponse,
  checkCommercialPolicyDrift,
  evaluateDealApproval,
} from "./dealRiskEngine.mjs";

export async function panelResolver({ context = {} } = {}) {
  const issueKey = context?.extension?.issue?.key || "REV-402";
  const evaluation = evaluateDealApproval({
    dealKey: issueKey,
    accountName: "Pacific Logistics Corp",
    arrUsd: 185000,
    discountPct: 22,
    paymentNetDays: 60,
    securityQuestionnaireDone: true,
  });
  return { issueKey, evaluation };
}

export async function evaluateDealAction({ payload = {} } = {}) {
  const evaluation = evaluateDealApproval(payload);
  return buildDealMcpToolResponse("evaluate-deal-approval", evaluation);
}

export async function checkPolicyDriftAction({ payload = {} } = {}) {
  const drift = checkCommercialPolicyDrift(payload);
  return {
    protocol: "atlassian-rovo-mcp/v1",
    tool: "check-policy-drift",
    runsOnAtlassian: true,
    payload: drift,
  };
}
