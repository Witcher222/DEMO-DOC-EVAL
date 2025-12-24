import { EvaluationModule, EvaluationResult, RedFlag, SimilarProposal, BudgetItem } from '@/types/evaluation';

export const moduleDefinitions: Omit<EvaluationModule, 'score' | 'confidence' | 'status' | 'explanation' | 'strengths' | 'weaknesses' | 'recommendations'>[] = [
  { id: 'novelty', name: 'Novelty & Innovation', icon: '🔬', color: 'novelty' },
  { id: 'technical', name: 'Technical Feasibility', icon: '⚙️', color: 'technical' },
  { id: 'financial', name: 'Financial Viability', icon: '💰', color: 'financial' },
  { id: 'impact', name: 'Potential Impact', icon: '🎯', color: 'impact' },
  { id: 'commercialization', name: 'Commercialization Strategy', icon: '📈', color: 'commercialization' },
  { id: 'team', name: 'Team Capabilities', icon: '👥', color: 'team' },
];

const moduleEvaluations: Record<string, { score: number; confidence: number; explanation: string; strengths: string[]; weaknesses: string[]; recommendations: string[] }[]> = {
  novelty: [
    {
      score: 0.90,
      confidence: 0.92,
      explanation: "The proposal addresses a critical gap in Indian opencast mining by developing India-specific guidelines for dump safety. The innovative approach combines geotechnical analysis with real-time monitoring systems, representing a significant advancement over current practices. The methodology incorporates machine learning algorithms for predictive failure analysis, which is particularly novel in the mining sector context. The research demonstrates strong potential for establishing new standards that could revolutionize safety protocols across the industry.",
      strengths: [
        "Addresses a significant unmet need in the Indian mining sector",
        "Innovative integration of ML with traditional geotechnical methods",
        "Scientifically rigorous methodology with peer-reviewed foundations",
        "Strong alignment with regulatory requirements and safety standards",
        "Novel approach to real-time monitoring and predictive analytics"
      ],
      weaknesses: [
        "Limited international scalability without significant adaptation",
        "Requires extensive site-specific calibration for different soil types"
      ],
      recommendations: [
        "Consider partnering with international mining organizations for broader validation",
        "Develop a standardized calibration protocol for different geological conditions",
        "Include case studies from diverse mining environments"
      ]
    },
    {
      score: 0.75,
      confidence: 0.85,
      explanation: "The proposal presents a moderately innovative approach to agricultural supply chain optimization. While the core concept of blockchain-based traceability has been explored elsewhere, the specific application to Indian agricultural contexts shows some novel considerations. The integration of IoT sensors with local farming practices demonstrates practical innovation, though the overall technical approach follows established patterns.",
      strengths: [
        "Practical adaptation of existing technology for local context",
        "Good understanding of Indian agricultural supply chain challenges",
        "Innovative mobile-first approach for rural accessibility"
      ],
      weaknesses: [
        "Core technology concept is not entirely new",
        "Similar solutions exist in other markets",
        "Limited differentiation from existing approaches"
      ],
      recommendations: [
        "Emphasize unique aspects specific to Indian agricultural challenges",
        "Consider additional innovative features to differentiate from competitors"
      ]
    },
    {
      score: 0.55,
      confidence: 0.78,
      explanation: "The proposal's approach to document digitization, while useful, relies heavily on existing OCR and classification technologies. The innovation primarily lies in the workflow optimization rather than technical advancement. The proposed solution addresses a real need but does not significantly push the boundaries of current capabilities.",
      strengths: [
        "Clear understanding of practical implementation needs",
        "Reasonable adaptation of existing technologies"
      ],
      weaknesses: [
        "Limited technical novelty",
        "Heavy reliance on off-the-shelf solutions",
        "Incremental rather than breakthrough innovation",
        "Similar products already available in market"
      ],
      recommendations: [
        "Identify unique technical challenges that require novel solutions",
        "Consider incorporating more advanced AI/ML techniques"
      ]
    }
  ],
  technical: [
    {
      score: 0.85,
      confidence: 0.88,
      explanation: "The technical architecture demonstrates a well-thought-out approach with clear separation of concerns and scalable design patterns. The proposed technology stack is modern and appropriate for the intended scale of operations. The team has considered edge cases and failure scenarios, with robust error handling mechanisms. The use of containerized microservices architecture ensures maintainability and deployment flexibility. Performance benchmarks indicate the system can handle projected loads with appropriate margins.",
      strengths: [
        "Robust and scalable architecture design",
        "Appropriate technology stack selection",
        "Comprehensive error handling and recovery mechanisms",
        "Clear deployment and maintenance strategy",
        "Performance testing methodology included"
      ],
      weaknesses: [
        "Some components rely on emerging technologies with limited production track record",
        "Integration complexity may require specialized expertise"
      ],
      recommendations: [
        "Include fallback mechanisms for emerging technology components",
        "Develop detailed technical documentation for maintenance teams",
        "Consider phased rollout to manage integration risks"
      ]
    },
    {
      score: 0.72,
      confidence: 0.82,
      explanation: "The technical feasibility is reasonable but some concerns exist regarding the scalability of certain components. The proposed database architecture may face performance issues at scale. While the core technical approach is sound, the timeline for implementation appears ambitious given the complexity of integrations required.",
      strengths: [
        "Solid core technical foundation",
        "Good use of proven technologies",
        "Clear technical milestones defined"
      ],
      weaknesses: [
        "Database scalability concerns at projected volumes",
        "Ambitious timeline for complex integrations",
        "Limited consideration for offline scenarios"
      ],
      recommendations: [
        "Revise database architecture for better scalability",
        "Extend timeline for critical integration phases",
        "Add offline capability requirements"
      ]
    },
    {
      score: 0.48,
      confidence: 0.75,
      explanation: "Significant technical concerns exist with the proposed approach. The architecture lacks clarity on how key components will interact, and several critical technical decisions appear to be based on optimistic assumptions. The team's technical capabilities may be insufficient for the proposed complexity.",
      strengths: [
        "Basic technical requirements understood",
        "Some relevant technology experience present"
      ],
      weaknesses: [
        "Architecture lacks necessary detail for evaluation",
        "Scalability not adequately addressed",
        "Missing critical technical specifications",
        "Team experience gaps in key areas"
      ],
      recommendations: [
        "Engage external technical consultants for architecture review",
        "Develop detailed technical specifications before proceeding",
        "Consider reducing scope to match team capabilities"
      ]
    }
  ],
  financial: [
    {
      score: 0.88,
      confidence: 0.90,
      explanation: "The financial projections are well-grounded with realistic assumptions and appropriate contingency buffers. The budget breakdown shows a clear understanding of cost drivers and resource allocation priorities. The proposed funding utilization aligns with industry benchmarks, and the team has demonstrated experience managing similar budgets. The cost-benefit analysis shows strong potential ROI within the projected timeline.",
      strengths: [
        "Comprehensive and realistic budget breakdown",
        "Appropriate contingency reserves (15% buffer)",
        "Clear milestone-based fund utilization plan",
        "Strong cost-benefit analysis with documented assumptions",
        "Experience with similar budget scales demonstrated"
      ],
      weaknesses: [
        "Currency fluctuation risks not fully addressed",
        "Some vendor cost estimates need revalidation"
      ],
      recommendations: [
        "Include currency hedging strategy for international components",
        "Obtain updated quotes from key vendors before finalization"
      ]
    },
    {
      score: 0.68,
      confidence: 0.80,
      explanation: "The financial planning shows moderate rigor with some areas requiring additional detail. The budget appears reasonable but certain line items lack supporting documentation. The contingency allocation is minimal, which may pose risks if unforeseen expenses arise. Overall financial management approach is acceptable but could be strengthened.",
      strengths: [
        "Major cost categories appropriately identified",
        "Reasonable overall budget for proposed scope",
        "Basic financial controls described"
      ],
      weaknesses: [
        "Insufficient contingency allocation (only 5%)",
        "Some estimates appear optimistic",
        "Limited detail on financial risk mitigation"
      ],
      recommendations: [
        "Increase contingency reserves to at least 10%",
        "Provide detailed supporting documentation for all estimates",
        "Develop comprehensive financial risk mitigation plan"
      ]
    },
    {
      score: 0.42,
      confidence: 0.72,
      explanation: "The financial aspects of the proposal raise significant concerns. The budget lacks detail and appears to underestimate several critical cost categories. The team's financial management experience for projects of this scale is unclear. The ROI projections appear overly optimistic without adequate justification.",
      strengths: [
        "Basic budget structure present",
        "Primary cost categories identified"
      ],
      weaknesses: [
        "Significant underestimation of key costs",
        "No contingency reserves allocated",
        "Unrealistic ROI projections",
        "Missing financial management plan",
        "No evidence of relevant financial experience"
      ],
      recommendations: [
        "Engage financial advisor to revise budget",
        "Develop realistic cost estimates with industry benchmarks",
        "Include experienced financial management in team"
      ]
    }
  ],
  impact: [
    {
      score: 0.92,
      confidence: 0.91,
      explanation: "The potential impact of this project is substantial and well-documented. The proposal clearly articulates benefits across multiple stakeholder groups including direct beneficiaries, industry partners, and broader societal impact. The expected outcomes align with national priorities and development goals. The scalability potential suggests impact could extend significantly beyond initial implementation scope.",
      strengths: [
        "Clear and measurable impact metrics defined",
        "Strong alignment with national development priorities",
        "Broad stakeholder benefits documented",
        "Excellent scalability potential for wider impact",
        "Long-term sustainability considerations included"
      ],
      weaknesses: [
        "Some impact claims would benefit from additional evidence",
        "Timeline for realizing full impact may be extended"
      ],
      recommendations: [
        "Include case studies or pilot data to support impact claims",
        "Develop interim impact milestones for tracking progress"
      ]
    },
    {
      score: 0.70,
      confidence: 0.83,
      explanation: "The proposal demonstrates moderate potential impact with clear benefits for the target user group. While the immediate impact is well-defined, the broader societal benefits are less clearly articulated. The scalability of impact beyond the initial implementation needs more consideration.",
      strengths: [
        "Clear benefits for primary target group",
        "Reasonable impact metrics proposed",
        "Good understanding of immediate beneficiaries"
      ],
      weaknesses: [
        "Limited consideration of broader impact",
        "Scalability of impact unclear",
        "Long-term sustainability needs attention"
      ],
      recommendations: [
        "Develop broader impact framework",
        "Consider secondary and tertiary beneficiary groups",
        "Include sustainability planning in impact assessment"
      ]
    },
    {
      score: 0.45,
      confidence: 0.70,
      explanation: "The impact case for this proposal is weak. While there may be some benefit to a narrow user group, the broader relevance and significance are not convincingly demonstrated. The proposal lacks clear impact metrics and does not adequately address how success would be measured.",
      strengths: [
        "Some potential benefit to specific user group identified"
      ],
      weaknesses: [
        "Limited scope of potential impact",
        "No clear impact metrics defined",
        "Unclear value proposition for stakeholders",
        "Missing sustainability considerations"
      ],
      recommendations: [
        "Reframe proposal to address broader challenges",
        "Develop specific, measurable impact indicators",
        "Conduct stakeholder analysis to identify additional beneficiaries"
      ]
    }
  ],
  commercialization: [
    {
      score: 0.82,
      confidence: 0.86,
      explanation: "The commercialization strategy is well-developed with a clear path to market. The team has identified appropriate target segments and developed realistic go-to-market timelines. The pricing strategy reflects market research and competitive analysis. Partnership opportunities have been identified and some preliminary discussions documented. The IP protection strategy is comprehensive.",
      strengths: [
        "Clear market segmentation and targeting strategy",
        "Realistic go-to-market timeline with milestones",
        "Competitive pricing strategy with market validation",
        "Identified partnership opportunities",
        "Comprehensive IP protection approach"
      ],
      weaknesses: [
        "International market strategy needs development",
        "Customer acquisition costs need validation"
      ],
      recommendations: [
        "Develop international expansion roadmap",
        "Conduct customer acquisition cost validation studies",
        "Formalize partnership discussions with LOIs"
      ]
    },
    {
      score: 0.65,
      confidence: 0.78,
      explanation: "The commercialization approach shows basic understanding of market dynamics but lacks depth in execution planning. While target markets are identified, the strategy for reaching and converting customers needs more detail. The competitive positioning is reasonable but differentiation could be stronger.",
      strengths: [
        "Basic market understanding demonstrated",
        "Target customer segments identified",
        "Some competitive awareness shown"
      ],
      weaknesses: [
        "Customer acquisition strategy underdeveloped",
        "Pricing rationale needs more support",
        "Limited partnership development"
      ],
      recommendations: [
        "Develop detailed customer acquisition funnel",
        "Conduct pricing sensitivity analysis",
        "Identify and approach potential strategic partners"
      ]
    },
    {
      score: 0.38,
      confidence: 0.68,
      explanation: "The commercialization strategy is significantly underdeveloped. The proposal lacks clear understanding of market dynamics, customer needs, and competitive landscape. The path from development to revenue generation is not adequately defined. Without substantial improvements, commercialization success is unlikely.",
      strengths: [
        "General market direction identified"
      ],
      weaknesses: [
        "No clear customer acquisition strategy",
        "Missing market validation",
        "Undefined pricing strategy",
        "No competitive positioning",
        "No partnership or distribution strategy"
      ],
      recommendations: [
        "Conduct comprehensive market research",
        "Develop customer validation process",
        "Engage commercialization expertise"
      ]
    }
  ],
  team: [
    {
      score: 0.87,
      confidence: 0.89,
      explanation: "The team composition is excellent with strong coverage across all required skill areas. The PI and Co-PIs have relevant experience and track records of successful project completion. Advisory board includes industry experts who can provide valuable guidance. The team has demonstrated ability to work together effectively on previous projects. Succession planning and knowledge management processes are in place.",
      strengths: [
        "Strong leadership with proven track record",
        "Comprehensive skill coverage across technical domains",
        "Excellent advisory board with industry expertise",
        "Previous successful collaboration history",
        "Clear roles and responsibilities defined"
      ],
      weaknesses: [
        "Some key team members have significant other commitments",
        "Junior team members will require mentoring support"
      ],
      recommendations: [
        "Ensure key personnel commitment is formalized",
        "Develop mentoring plan for junior team members",
        "Consider additional backup resources for critical roles"
      ]
    },
    {
      score: 0.73,
      confidence: 0.81,
      explanation: "The team has relevant expertise in most required areas but some skill gaps exist. The leadership is capable but has limited experience with projects of this specific nature. The team structure is reasonable but would benefit from additional specialist expertise in certain areas. Collaboration history is limited.",
      strengths: [
        "Core technical expertise present",
        "Motivated team with relevant backgrounds",
        "Good academic credentials"
      ],
      weaknesses: [
        "Limited experience with similar projects",
        "Some skill gaps in specialized areas",
        "Team has not previously collaborated"
      ],
      recommendations: [
        "Recruit additional expertise in identified gap areas",
        "Develop team-building activities early in project",
        "Consider industry mentors for guidance"
      ]
    },
    {
      score: 0.40,
      confidence: 0.65,
      explanation: "Significant concerns exist regarding team capability to execute the proposed project. Key expertise areas are either missing or represented by team members with limited experience. The team structure does not align well with project requirements. Leadership experience for projects of this complexity is insufficient.",
      strengths: [
        "Basic academic qualifications present",
        "Team shows enthusiasm for the project"
      ],
      weaknesses: [
        "Critical skill gaps not addressed",
        "Limited relevant project experience",
        "Leadership inexperience for project scale",
        "No advisory support identified",
        "Unclear role allocation"
      ],
      recommendations: [
        "Recruit experienced team members in gap areas",
        "Engage project management expertise",
        "Form advisory board with relevant experience",
        "Consider scope reduction to match capabilities"
      ]
    }
  ]
};

const redFlagSets: RedFlag[][] = [
  [
    { severity: 'low', title: 'Minor Documentation Gap', description: 'Some supporting documents for team qualifications are pending submission.' }
  ],
  [
    { severity: 'medium', title: 'Budget Clarification Needed', description: 'The contingency allocation is below recommended levels (5% vs 10% minimum).' },
    { severity: 'low', title: 'Timeline Concerns', description: 'Phase 2 timeline appears ambitious given the scope of integration work.' }
  ],
  [
    { severity: 'high', title: 'Significant Budget Gaps', description: 'The proposed budget significantly underestimates infrastructure and personnel costs.' },
    { severity: 'high', title: 'Team Capability Concerns', description: 'Key technical roles lack experienced personnel assignment.' },
    { severity: 'medium', title: 'Missing Market Validation', description: 'No evidence of customer discovery or market validation provided.' }
  ]
];

const keyFindingSets: string[][] = [
  [
    "The proposal addresses a genuine industry need with significant potential for positive impact in the mining safety sector.",
    "Technical approach is innovative and well-grounded in established scientific principles.",
    "Team has demonstrated expertise and relevant track record for successful execution.",
    "Strong alignment with government safety regulations and industry standards.",
    "Budget is comprehensive with appropriate contingency provisions."
  ],
  [
    "The core concept has merit and addresses a relevant market need.",
    "Technical feasibility is reasonable but requires attention to scalability concerns.",
    "Some gaps in team expertise should be addressed before project commencement.",
    "Financial planning needs strengthening with more detailed cost estimates.",
    "Commercialization strategy shows promise but requires further development."
  ],
  [
    "The proposal concept requires significant revision to be viable.",
    "Technical approach lacks necessary detail and rigor.",
    "Team composition does not adequately support project requirements.",
    "Financial planning is insufficient for a project of this scope.",
    "Impact case is not convincingly demonstrated."
  ]
];

const similarProposalSets: SimilarProposal[][] = [
  [
    { id: 'SP001', title: 'AI-Based Mine Safety Monitoring System', similarity: 0.82, score: 78.5, date: '2024-08' },
    { id: 'SP002', title: 'Geotechnical Risk Assessment Framework', similarity: 0.71, score: 85.2, date: '2024-06' },
    { id: 'SP003', title: 'Smart Dump Stability Analysis Tool', similarity: 0.68, score: 72.1, date: '2024-09' }
  ],
  [
    { id: 'SP004', title: 'Agricultural Supply Chain Platform', similarity: 0.75, score: 68.3, date: '2024-07' },
    { id: 'SP005', title: 'Farm-to-Market Traceability System', similarity: 0.69, score: 71.8, date: '2024-05' }
  ],
  [
    { id: 'SP006', title: 'Document Processing Automation', similarity: 0.88, score: 52.4, date: '2024-04' },
    { id: 'SP007', title: 'OCR-Based Digitization Solution', similarity: 0.79, score: 61.2, date: '2024-03' }
  ]
];

const budgetBreakdownSets: BudgetItem[][] = [
  [
    { category: 'Personnel & Salaries', amount: 18500000, percentage: 40.7 },
    { category: 'Equipment & Hardware', amount: 8200000, percentage: 18.0 },
    { category: 'Software & Licenses', amount: 4500000, percentage: 9.9 },
    { category: 'Field Studies & Testing', amount: 6800000, percentage: 14.9 },
    { category: 'Travel & Logistics', amount: 2100000, percentage: 4.6 },
    { category: 'Contingency Reserve', amount: 5400000, percentage: 11.9 }
  ],
  [
    { category: 'Development Team', amount: 12000000, percentage: 48.0 },
    { category: 'Infrastructure', amount: 5500000, percentage: 22.0 },
    { category: 'Marketing & Outreach', amount: 3000000, percentage: 12.0 },
    { category: 'Operations', amount: 3200000, percentage: 12.8 },
    { category: 'Contingency', amount: 1300000, percentage: 5.2 }
  ],
  [
    { category: 'Salaries', amount: 8000000, percentage: 53.3 },
    { category: 'Equipment', amount: 4000000, percentage: 26.7 },
    { category: 'Other Expenses', amount: 3000000, percentage: 20.0 }
  ]
];

const executiveSummaries: string[] = [
  "This proposal presents a highly innovative approach to addressing mining safety challenges in India. The project demonstrates strong technical foundations, competent team composition, and realistic financial planning. The potential impact on mining safety standards and regulatory compliance is significant. We recommend APPROVAL with minor conditions related to timeline clarification and vendor cost revalidation.",
  "The proposal shows moderate promise in addressing agricultural supply chain challenges. While the core concept is sound, several areas require attention including financial planning strengthening and team capability augmentation. The technical approach is feasible but scalability concerns should be addressed. We recommend conditional approval pending resolution of identified gaps.",
  "The proposal requires substantial revision before it can be considered for funding. Key concerns include inadequate technical specifications, insufficient team capabilities, and unrealistic financial projections. The innovation level is below threshold requirements, and the impact case needs significant strengthening. We recommend REJECTION with invitation to resubmit after addressing fundamental concerns."
];

export function generateMockEvaluation(documentName: string, profileIndex: number = 0): EvaluationResult {
  const safeIndex = profileIndex % 3;
  
  const modules: EvaluationModule[] = moduleDefinitions.map((def) => {
    const moduleData = moduleEvaluations[def.id][safeIndex];
    return {
      ...def,
      ...moduleData,
      status: 'completed' as const
    };
  });

  const avgScore = modules.reduce((sum, m) => sum + m.score, 0) / modules.length;
  const finalScore = Math.round(avgScore * 100 * 10) / 10;

  let grade: 'A' | 'B' | 'C' | 'D' | 'F';
  let recommendation: 'APPROVE' | 'NEEDS REVIEW' | 'REJECT';

  if (finalScore >= 85) {
    grade = 'A';
    recommendation = 'APPROVE';
  } else if (finalScore >= 70) {
    grade = 'B';
    recommendation = 'NEEDS REVIEW';
  } else if (finalScore >= 55) {
    grade = 'C';
    recommendation = 'NEEDS REVIEW';
  } else if (finalScore >= 40) {
    grade = 'D';
    recommendation = 'REJECT';
  } else {
    grade = 'F';
    recommendation = 'REJECT';
  }

  return {
    id: `EVAL-${Date.now()}`,
    documentName,
    finalScore,
    grade,
    recommendation,
    evaluationDate: new Date(),
    modules,
    redFlags: redFlagSets[safeIndex],
    keyFindings: keyFindingSets[safeIndex],
    similarProposals: similarProposalSets[safeIndex],
    budgetBreakdown: budgetBreakdownSets[safeIndex],
    executiveSummary: executiveSummaries[safeIndex]
  };
}

export const sampleEvaluations: EvaluationResult[] = [
  generateMockEvaluation('Mining_Safety_Proposal_2025.pdf', 0),
  generateMockEvaluation('AgriTech_Supply_Chain_v2.pdf', 1),
  generateMockEvaluation('Document_Digitization_Project.pdf', 2)
];

export function getRandomProfileIndex(): number {
  const weights = [0.4, 0.35, 0.25]; // 40% high, 35% medium, 25% low
  const random = Math.random();
  if (random < weights[0]) return 0;
  if (random < weights[0] + weights[1]) return 1;
  return 2;
}
