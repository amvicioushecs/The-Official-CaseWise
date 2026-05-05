
export interface AuditFinding {
  amendment: string;
  violation_detected: string;
  precedent_reference: string;
  status: "VOIDABLE / UNCONSTITUTIONAL" | "FLAGGED FOR REVIEW";
  severity: "high" | "medium" | "low";
  explanation: string;
}

const CONSTITUTION_MAP = {
  "2nd_AM": {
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
    constants: [/jury\s+trial/i, /common\s+law/i, /twenty\s+dollars/i],
    red_flags: [
      { pattern: /judge\s+weighed\s+credibility/i, label: "Judicial Fact-Weighing" },
      { pattern: /directed\s+verdict\s+on\s+fact/i, label: "Fact-Based Directed Verdict" },
      { pattern: /summary\s+judgment\s+on\s+credible\s+dispute/i, label: "Premature Summary Judgment" }
    ],
    precedent: "Anderson v. Liberty Lobby"
  },
  "ADMIN_OVERREACH": {
    constants: [/agency/i, /administrative/i, /regulation/i, /commission/i],
    red_flags: [
      { pattern: /exhaustion\s+of\s+administrative\s+remedies/i, label: "Administrative Barrier to Article III" },
      { pattern: /deference/i, label: "Chevron-style Deference (Obsolete/Unlawful)" },
      { pattern: /quasi-judicial/i, label: "Unlawful Quasi-Judicial Adjudication" },
      { pattern: /final\s+agency\s+action/i, label: "Administrative Procedural Trap" }
    ],
    precedent: "Loper Bright / West Virginia v. EPA"
  }
};

export function runDeterministicAudit(text: string): AuditFinding[] {
  const results: AuditFinding[] = [];

  for (const [key, data] of Object.entries(CONSTITUTION_MAP)) {
    const isRelevant = data.constants.some(p => p.test(text));
    
    if (isRelevant) {
      for (const flag of data.red_flags) {
        if (flag.pattern.test(text)) {
          results.push({
            amendment: key.replace("_AM", ""),
            violation_detected: flag.label,
            precedent_reference: data.precedent,
            status: "VOIDABLE / UNCONSTITUTIONAL",
            severity: "high",
            explanation: `Deterministic match for pattern: "${flag.label}" within ${key} context.`
          });
        }
      }
    }
  }

  return results;
}
