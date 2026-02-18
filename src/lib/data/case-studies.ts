import { CaseStudy } from "@/types";

export const caseStudies: CaseStudy[] = [
  {
    id: "petrozuata",
    projectName: "Petrozuata",
    client: "PDVSA / ConocoPhillips",
    partners: ["ConocoPhillips", "PDVSA"],
    location: "Faja del Orinoco, Anzoátegui State",
    timeline: "1996–2007",
    workerCount: "~300",
    capacity: "120,000 bbl/day",
    scope:
      "Full workforce deployment for extra-heavy crude extraction and upgrader operations at the José industrial complex. Apoyoman managed recruitment, payroll, and field logistics across one of the earliest and largest Apertura Petrolera joint ventures.",
    keyDeliverables: [
      "Recruitment of specialized oilfield operators and technical staff",
      "Payroll management under Venezuelan labor law (LOT/LOTTT)",
      "Logistics coordination for field camps and worker transportation",
      "LOPCYMAT occupational health and safety compliance",
      "IVSS social security registration and contributions",
    ],
  },
  {
    id: "ameriven",
    projectName: "Ameriven (Hamaca Project)",
    client: "Petrolera Ameriven",
    partners: ["ConocoPhillips", "ChevronTexaco", "PDVSA"],
    location: "Hamaca Concession, Orinoco Belt",
    timeline: "2001–2007",
    workerCount: "~350",
    capacity: "180,000 bbl/day",
    scope:
      "Workforce provision for the Hamaca concession, one of the Orinoco Belt's major extra-heavy crude extraction and upgrading operations. Managed skilled and semi-skilled labor across field operations and the José upgrader facility.",
    keyDeliverables: [
      "Skilled and semi-skilled labor recruitment at scale",
      "Field camp administration and accommodation coordination",
      "Payroll and benefits administration for multi-hundred worker workforce",
      "HSE safety training programs and compliance",
      "Collective bargaining agreement (CBA) administration",
    ],
  },
  {
    id: "sincor",
    projectName: "Sincor",
    client: "Sincor (later PetroCedeño)",
    partners: ["TotalEnergies", "PDVSA", "Statoil/Equinor"],
    location: "Orinoco Belt to José Upgrader, Anzoátegui",
    timeline: "2000–2007",
    workerCount: "~320",
    capacity: "200,000 bbl/day",
    scope:
      "Workforce support for the Sincor heavy oil project, processing extra-heavy crude into 32° API syncrude. Coordinated multi-national HSE compliance across French, Norwegian, and Venezuelan operational standards.",
    keyDeliverables: [
      "Technical workforce recruitment for upgrader and field operations",
      "Multi-national HSE compliance coordination (French, Norwegian, Venezuelan standards)",
      "Payroll processing under Venezuelan fiscal regime",
      "Transport and logistics for field-to-upgrader operations",
      "Regulatory compliance with LOPCYMAT and INPSASEL",
    ],
  },
  {
    id: "pdvsa",
    projectName: "PDVSA Subsidiaries",
    client: "PDVSA Operating Subsidiaries",
    partners: ["Maraven", "Corpoven", "Lagoven", "CIED"],
    location: "Zulia, Falcón, Carabobo, Anzoátegui, Monagas",
    timeline: "1989–2010",
    workerCount: "400+",
    scope:
      "Continuous workforce services across multiple PDVSA subsidiaries spanning the company's full operational history. Provided maintenance crews, administrative staff, and specialized technical personnel across Venezuela's major oil-producing regions.",
    keyDeliverables: [
      "Long-term staffing contracts across multiple operating regions",
      "Venezuelan social security (IVSS) compliance and contributions",
      "INCES, BANAVIH, and FAOV mandatory contributions",
      "Collective bargaining agreement administration",
      "Worker benefits management including utilidades, vacaciones, and prestaciones",
    ],
  },
  {
    id: "otac",
    projectName: "OTAC",
    client: "Venezuelan Government / PDVSA",
    partners: ["PDVSA"],
    location: "Caracas and Eastern Venezuela",
    timeline: "1992–1996",
    workerCount: "~200",
    scope:
      "Workforce management and staffing support for OTAC (Oficina Técnica de Administración Cambiaria), the Venezuelan government's foreign exchange control administration office. Provided personnel at all organizational levels during a critical period of economic policy implementation.",
    keyDeliverables: [
      "Administrative and technical staff placement at all organizational levels",
      "Contract labor administration and management",
      "Document management and regulatory compliance support",
      "Payroll processing for government-contracted personnel",
      "Multi-site coordination across Caracas and eastern Venezuela",
    ],
  },
];

export const featuredCaseStudies = caseStudies.slice(0, 3);
