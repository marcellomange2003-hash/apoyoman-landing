import { Service } from "@/types";

export const services: Service[] = [
  {
    id: "recruitment",
    title: "Recruitment & Workforce Deployment",
    description:
      "End-to-end recruitment of skilled, semi-skilled, and administrative personnel for oil and gas operations. From welders and pipefitters to HSE coordinators and project administrators.",
    details: [
      "Candidate sourcing and vetting across Venezuela's oil regions",
      "Skills assessment and certification verification",
      "Mobilization to remote field locations",
      "Workforce scaling for project phases (ramp-up to demobilization)",
      "Specialized technical recruitment for upgrader and refinery operations",
    ],
    icon: "recruitment",
  },
  {
    id: "payroll",
    title: "Payroll & Labor Compliance",
    description:
      "Full payroll processing and labor law compliance under the Venezuelan regulatory framework. Deep expertise in the country's complex labor legislation and mandatory contributions.",
    details: [
      "Monthly payroll processing in VES/USD",
      "IVSS (social security) registration and contributions",
      "INCES, BANAVIH, and FAOV mandatory contributions",
      "LOPCYMAT occupational health and safety compliance",
      "Collective bargaining agreement (CBA) administration",
      "Statutory benefits: utilidades, vacaciones, prestaciones sociales",
    ],
    icon: "compliance",
  },
  {
    id: "logistics",
    title: "Logistics & Field Support",
    description:
      "Operational logistics for remote and field-based oil operations across Venezuela's major producing regions, from the Orinoco Belt to Lake Maracaibo.",
    details: [
      "Worker transportation to and from field sites",
      "Camp administration and accommodation coordination",
      "PPE and equipment provisioning",
      "Catering and welfare services coordination",
      "Multi-site logistics across Venezuela's oil-producing states",
    ],
    icon: "logistics",
  },
  {
    id: "expatriate",
    title: "Expatriate Services Coordination",
    description:
      "Support services for international staff working in Venezuelan oil operations, bridging the gap between global HR requirements and local regulatory compliance.",
    details: [
      "Work permit and visa coordination",
      "In-country orientation and safety briefings",
      "Local regulatory compliance advisory",
      "Liaison with international HR departments",
      "Cultural integration and operational onboarding support",
    ],
    icon: "expatriate",
  },
];
