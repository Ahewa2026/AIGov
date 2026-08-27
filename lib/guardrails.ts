export type Guardrail = {
  number: number;
  title: string;
  summary: string;
  points: string[];
};

export const guardrails: Guardrail[] = [
  {
    number: 1,
    title:
      "Establish, implement and publish an accountability process including governance, internal capability and a strategy for regulatory compliance.",
    summary:
      "Creates the foundation for your organisation's use of AI. Set up the required accountability processes to guide safe and responsible use.",
    points: [
      "An overall owner for AI use",
      "An AI strategy",
      "Any training your organisation will need",
    ],
  },
  {
    number: 2,
    title:
      "Establish and implement a risk management process to identify and mitigate risks.",
    summary:
      "Assess AI impact and risk based on how you use the AI system, starting from the full range of potential harms surfaced by a stakeholder impact assessment (guardrail 10).",
    points: [
      "Risk management process covering the full AI lifecycle",
      "Risk assessed against actual use, not just the system in isolation",
      "Risk assessments completed on an ongoing basis, not just once",
    ],
  },
  {
    number: 3,
    title:
      "Protect AI systems, and implement data governance measures to manage data quality and provenance.",
    summary:
      "Appropriate data governance, privacy and cybersecurity measures to protect AI systems, tailored to use case and risk profile.",
    points: [
      "Data quality",
      "Data provenance",
      "Cyber vulnerabilities",
    ],
  },
  {
    number: 4,
    title:
      "Test AI models and systems to evaluate model performance and monitor the system once deployed.",
    summary:
      "Thoroughly test AI systems and models before deployment, then monitor for behaviour changes or unintended consequences against clearly defined acceptance criteria.",
    points: [
      "Pre-deployment testing against defined acceptance criteria",
      "Acceptance criteria informed by your risk and impact assessment",
      "Ongoing monitoring for drift and unintended consequences post-deployment",
    ],
  },
  {
    number: 5,
    title:
      "Enable human control or intervention in an AI system to achieve meaningful human oversight across the life cycle.",
    summary:
      "AI systems are generally made up of multiple components from different supply chain parties — meaningful human oversight lets you intervene and reduces the potential for unintended harms.",
    points: [
      "Human control or intervention mechanisms across the AI lifecycle",
      "Oversight that accounts for multi-party, multi-component supply chains",
      "Ability to intervene before harm reaches users",
    ],
  },
  {
    number: 6,
    title:
      "Inform end-users regarding AI-enabled decisions, interactions with AI and AI-generated content.",
    summary:
      "Create trust with users by disclosing when you use AI, its role, and when content is AI-generated — in whatever way best fits the use case, stakeholders and technology.",
    points: [
      "Disclosure of AI-enabled decisions and interactions",
      "Disclosure of AI-generated content",
      "Disclosure mechanism matched to use case and audience",
    ],
  },
  {
    number: 7,
    title:
      "Establish processes for people impacted by AI systems to challenge use or outcomes.",
    summary:
      "Give users, organisations, people and society impacted by AI systems a way to challenge how AI is being used and contest decisions, outcomes or interactions.",
    points: [
      "A defined process to challenge AI use",
      "A defined process to contest AI-driven decisions and outcomes",
      "Accessible to everyone the system actually impacts",
    ],
  },
  {
    number: 8,
    title:
      "Be transparent with other organisations across the AI supply chain about data, models and systems to help them effectively address risks.",
    summary:
      "Share the information other organisations across the AI supply chain need to understand and manage risk.",
    points: [
      "Understand the components used, including data, models and systems",
      "Understand how the system was built",
      "Understand and manage the risk of using the AI system",
    ],
  },
  {
    number: 9,
    title:
      "Keep and maintain records to allow third parties to assess compliance with guardrails.",
    summary:
      "Maintain records that show you have adopted and are complying with the guardrails, including an AI inventory and consistent system documentation.",
    points: [
      "AI inventory covering every system in use",
      "Consistent, audit-ready AI system documentation",
      "Records available for third-party compliance assessment",
    ],
  },
  {
    number: 10,
    title:
      "Engage your stakeholders and evaluate their needs and circumstances, with a focus on safety, diversity, inclusion and fairness.",
    summary:
      "Identify and engage stakeholders over the life of the AI system to surface potential harms and unintended consequences, and to remove unwanted bias and ethical prejudice.",
    points: [
      "Stakeholder engagement across the AI system lifecycle",
      "Identification of potential and real unintended consequences",
      "Minimised bias, ethical prejudice, and improved accessibility and fairness",
    ],
  },
];
