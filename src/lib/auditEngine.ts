
export interface AuditFinding {
  amendment: string;
  violation_detected: string;
  precedent_reference: string;
  status: "VOIDABLE / UNCONSTITUTIONAL" | "FLAGGED FOR REVIEW" | "ADMINISTRATIVE TRAP";
  severity: "high" | "medium" | "low";
  explanation: string;
  auditType: "constitutional" | "administrative";
}

const CONSTITUTION_MAP = {
  "2nd_AM": {
    type: "constitutional",
    constants: [/bear\s+arms/i, /militia/i, /infringed/i, /keep\s+and\s+bear/i],
    red_flags: [
      { pattern: /tax\s+on\s+exercise/i, label: "Unlawful Tax on Right" },
      { pattern: /categorical\s+ban/i, label: "Categorical Ban" },
      { pattern: /suitability\s+test/i, label: "Subjective Suitability Test" },
      { pattern: /interest\s+balancing/i, label: "Prohibited Interest Balancing (Bruen)" }
    ],
    precedent: "NYSRPA v. Bruen / D.C. v. Heller"
  },
  "7th_AM": {
    type: "constitutional",
    constants: [/jury\s+trial/i, /common\s+law/i, /twenty\s+dollars/i],
    red_flags: [
      { pattern: /judge\s+weighed\s+credibility/i, label: "Judicial Fact-Weighing" },
      { pattern: /directed\s+verdict\s+on\s+fact/i, label: "Fact-Based Directed Verdict" },
      { pattern: /summary\s+judgment\s+on\s+credible\s+dispute/i, label: "Premature Summary Judgment" }
    ],
    precedent: "Anderson v. Liberty Lobby"
  },
  "ADMIN_OVERREACH": {
    type: "administrative",
    constants: [/agency/i, /administrative/i, /regulation/i, /commission/i, /remedy/i, /exhaustion/i],
    red_flags: [
      { pattern: /in\s+camera/i, label: "SECRECY_GATE: In Camera Proceeding" },
      { pattern: /sealed\s+proceeding/i, label: "SECRECY_GATE: Sealed Proceeding" },
      { pattern: /confidential\s+administrative/i, label: "SECRECY_GATE: Confidential Admin" },
      { pattern: /exhaustion/i, label: "PROCESS_LOOP: Exhaustion of Remedies" },
      { pattern: /remand\s+to\s+agency/i, label: "PROCESS_LOOP: Remand to Agency" },
      { pattern: /administrative\s+remedy/i, label: "PROCESS_LOOP: Administrative Remedy Trap" },
      { pattern: /administrative\s+notice/i, label: "FACT_USURPATION: Administrative Notice" },
      { pattern: /summary\s+disposition/i, label: "FACT_USURPATION: Summary Disposition" },
      { pattern: /ministerial\s+determination/i, label: "FACT_USURPATION: Ministerial Determination" },
      { pattern: /public\s+policy/i, label: "SOVEREIGN_BYPASS: Public Policy Superiority" },
      { pattern: /compelling\s+state\s+interest/i, label: "SOVEREIGN_BYPASS: Compelling State Interest" },
      { pattern: /regulatory\s+necessity/i, label: "SOVEREIGN_BYPASS: Regulatory Necessity" }
    ],
    precedent: "Loper Bright / West Virginia v. EPA / SEC v. Jarkesy"
  }
};

export function runDeterministicAudit(text: string): AuditFinding[] {
  const results: AuditFinding[] = [];

  for (const [key, data] of Object.entries(CONSTITUTION_MAP)) {
    // @ts-ignore
    const isRelevant = data.constants.some(p => p.test(text));
    
    if (isRelevant) {
      // @ts-ignore
      for (const flag of data.red_flags) {
        if (flag.pattern.test(text)) {
          results.push({
            amendment: key.replace("_AM", ""),
            violation_detected: flag.label,
            // @ts-ignore
            precedent_reference: data.precedent,
            status: "VOIDABLE / UNCONSTITUTIONAL",
            severity: "high",
            explanation: `Deterministic match for pattern: "${flag.label}" within ${key} context.`,
            // @ts-ignore
            auditType: data.type
          });
        }
      }
    }
  }

  return results;
}
