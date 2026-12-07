import test from "node:test";
import assert from "node:assert/strict";
import {
  REQUIRED_PLAYBOOK_SECTIONS,
  buildDealMcpToolResponse,
  checkCommercialPolicyDrift,
  evaluateDealApproval,
} from "../src/dealRiskEngine.mjs";
import {
  checkPolicyDriftAction,
  evaluateDealAction,
  panelResolver,
} from "../src/forgeHandlers.js";
import { runDealDeskDemo } from "../src/cliDemo.mjs";

test("1. Standard clean enterprise deal fast-tracks at 100/100", () => {
  const res = evaluateDealApproval({
    dealKey: "REV-10",
    discountPct: 10,
    paymentNetDays: 30,
    securityQuestionnaireDone: true,
  });
  assert.equal(res.confidenceScore, 100);
  assert.equal(res.decision, "FAST_TRACK_APPROVED");
  assert.deepEqual(res.requiredApprovers, ["Deal Desk"]);
  assert.equal(res.blockers.length, 0);
});

test("2. Discount between 16% and 25% routes to Sales Director cleanly", () => {
  const res = evaluateDealApproval({ discountPct: 20, paymentNetDays: 30 });
  assert.equal(res.confidenceScore, 88);
  assert.equal(res.decision, "FAST_TRACK_APPROVED");
  assert.ok(res.requiredApprovers.includes("Sales Director"));
});

test("3. Discount > 25% triggers VP Finance escalation & blocker", () => {
  const res = evaluateDealApproval({ discountPct: 30, paymentNetDays: 30 });
  assert.equal(res.confidenceScore, 72);
  assert.equal(res.decision, "CONDITIONAL_SIGN_OFF");
  assert.ok(res.requiredApprovers.includes("VP Finance"));
  assert.ok(res.blockers.some((b) => b.includes("VP Finance")));
});

test("4. Net 90+ payment terms route to Credit Committee", () => {
  const res = evaluateDealApproval({ discountPct: 10, paymentNetDays: 90 });
  assert.ok(res.requiredApprovers.includes("Credit Committee"));
  assert.equal(res.decision, "CONDITIONAL_SIGN_OFF");
});

test("5. Missing SOC2 security sign-off penalizes score and requires InfoSec", () => {
  const res = evaluateDealApproval({ securityQuestionnaireDone: false });
  assert.equal(res.confidenceScore, 82);
  assert.ok(res.requiredApprovers.includes("InfoSec"));
});

test("6. Prohibited legal redlines without exception force HOLD_ESCALATION_REQUIRED", () => {
  const res = evaluateDealApproval({
    discountPct: 10,
    paymentNetDays: 30,
    clausesRequested: ["unlimited_liability"],
  });
  assert.equal(res.decision, "HOLD_ESCALATION_REQUIRED");
  assert.ok(res.requiredApprovers.includes("General Counsel (Legal)"));
});

test("7. Approved legal exception key clears unapproved clause penalty", () => {
  const drift = checkCommercialPolicyDrift({
    playbookSections: REQUIRED_PLAYBOOK_SECTIONS,
    clausesRequested: ["unlimited_liability"],
    approvedExceptionKey: "GC-EXC-2026-88",
  });
  assert.equal(drift.compliant, true);
  assert.equal(drift.policyScorePenalty, 0);
});

test("8. Missing Confluence playbook sections flag policy drift penalties", () => {
  const drift = checkCommercialPolicyDrift({
    playbookSections: ["discount_cap_matrix"],
    clausesRequested: [],
  });
  assert.equal(drift.compliant, false);
  assert.equal(drift.missingSections.length, 3);
  assert.equal(drift.policyScorePenalty, 30);
});

test("9. Invalid financial bounds throw clean validation error", () => {
  assert.throws(() => evaluateDealApproval({ discountPct: 110 }));
  assert.throws(() => evaluateDealApproval({ arrUsd: -500 }));
});

test("10. MCP tool formatter sets Runs on Atlassian zero-egress metadata", () => {
  const ev = evaluateDealApproval({ dealKey: "REV-77" });
  const mcp = buildDealMcpToolResponse("evaluate-deal-approval", ev);
  assert.equal(mcp.protocol, "atlassian-rovo-mcp/v1");
  assert.equal(mcp.runsOnAtlassian, true);
  assert.equal(mcp.externalNetworkEgress, false);
  assert.match(mcp.summary, /REV-77/);
});

test("11. Forge resolver and Rovo action handlers execute cleanly end-to-end", async () => {
  const panel = await panelResolver({ context: { extension: { issue: { key: "REV-402" } } } });
  assert.equal(panel.issueKey, "REV-402");
  assert.equal(panel.evaluation.dealKey, "REV-402");

  const act1 = await evaluateDealAction({ payload: { dealKey: "REV-500", discountPct: 28 } });
  assert.equal(act1.payload.decision, "CONDITIONAL_SIGN_OFF");

  const act2 = await checkPolicyDriftAction({ payload: { playbookSections: REQUIRED_PLAYBOOK_SECTIONS } });
  assert.equal(act2.payload.compliant, true);
});

test("12. CLI 3-scenario demo returns Fast-Track, Escalated, and Hold decisions", () => {
  const out = runDealDeskDemo();
  assert.equal(out.length, 3);
  assert.equal(out[0].payload.decision, "FAST_TRACK_APPROVED");
  assert.equal(out[1].payload.decision, "HOLD_ESCALATION_REQUIRED");
  assert.equal(out[2].payload.decision, "HOLD_ESCALATION_REQUIRED");
});
