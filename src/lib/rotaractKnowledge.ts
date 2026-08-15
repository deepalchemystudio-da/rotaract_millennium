/**
 * Authoritative Rotaract & Rotary International Knowledge Base
 * Priority 1: Rotary International Official Policy Documents & Code of Policies
 * Priority 2: Rotary District Official Guidelines
 * Priority 3: Rotaract Club of Coimbatore Millennium Official Data
 */

export interface KnowledgeEntry {
  id: string;
  category: "General" | "Leadership" | "Governance" | "ClubData" | "Dues" | "Policy";
  title: string;
  keywords: string[];
  content: string;
  source: "Rotary International" | "Rotaract District 3206" | "Rotaract Club of Coimbatore Millennium";
  isOfficialPolicy: boolean;
}

export const ROTARACT_KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    id: "what-is-rotaract",
    category: "General",
    title: "What is Rotaract?",
    keywords: ["what is rotaract", "definition", "purpose", "rotaract meaning", "about rotaract"],
    content:
      "Rotaract is a global organization for young adults and professionals (ages 18 and older) sponsored by Rotary International. It brings together people to exchange ideas with leaders in the community, develop leadership and professional skills, and have fun through service. Rotaract clubs operate as equal partners in Rotary's global service network.",
    source: "Rotary International",
    isOfficialPolicy: true,
  },
  {
    id: "rotary-rotaract-relationship",
    category: "Governance",
    title: "Relationship Between Rotary and Rotaract",
    keywords: ["relationship", "rotary and rotaract", "rotary relationship", "parent organization", "sponsor club"],
    content:
      "Rotaract is an official membership type of Rotary International. While Rotaract clubs are sponsored by local Rotary clubs, they are self-governing and self-supporting, operating as equal partners in Rotary service. The Rotaract Club of Coimbatore Millennium is sponsored by the Rotary Club of Coimbatore Millennium.",
    source: "Rotary International",
    isOfficialPolicy: true,
  },
  {
    id: "president-responsibilities",
    category: "Leadership",
    title: "Responsibilities of a Rotaract President",
    keywords: ["president role", "president responsibilities", "what does a president do", "president duties"],
    content:
      "The Rotaract Club President sets the club's annual vision, presides over club and board meetings, appoints committee chairs, represents the club at Rotary District assemblies and conferences, and ensures compliance with Rotary International guidelines and club bylaws.",
    source: "Rotary International",
    isOfficialPolicy: true,
  },
  {
    id: "secretary-responsibilities",
    category: "Leadership",
    title: "Responsibilities of a Rotaract Secretary",
    keywords: ["secretary role", "secretary responsibilities", "what does a secretary do", "secretary duties"],
    content:
      "The Rotaract Club Secretary maintains all official club records, records meeting minutes, manages membership rosters, handles official club correspondence, and ensures timely reporting to Rotary District leaders and Rotary International.",
    source: "Rotary International",
    isOfficialPolicy: true,
  },
  {
    id: "treasurer-responsibilities",
    category: "Leadership",
    title: "Responsibilities of a Rotaract Treasurer",
    keywords: ["treasurer role", "treasurer responsibilities", "what does a treasurer do", "financial officer"],
    content:
      "The Rotaract Club Treasurer oversees club finances, collects annual dues, manages project budgets, maintains transparent financial ledgers, and presents regular financial reports to the Board and members.",
    source: "Rotary International",
    isOfficialPolicy: true,
  },
  {
    id: "board-structure",
    category: "Governance",
    title: "Rotaract Club Board Structure",
    keywords: ["board structure", "board members", "board role", "governance"],
    content:
      "A standard Rotaract Club Board consists of Executive Officers (President, Vice President, Secretary, Treasurer, Immediate Past President) and Directors governing specific avenues of service: Club Service, Community Service, Professional Development, International Service, and Public Relations.",
    source: "Rotary International",
    isOfficialPolicy: true,
  },
  {
    id: "official-rotaract-rules",
    category: "Policy",
    title: "Official Rotaract Rules and Guidelines",
    keywords: ["official rules", "rotaract rules", "policies", "bylaws", "guidelines", "code of policies"],
    content:
      "Official Rotaract Rules dictate that clubs must be non-political, non-sectarian, sponsored by a Rotary club, adhere to the Rotary Code of Policies, maintain transparent financial accounting, and promote international peace and understanding through ethical leadership.",
    source: "Rotary International",
    isOfficialPolicy: true,
  },
  {
    id: "district-structure",
    category: "Governance",
    title: "Rotaract District Structure & Leadership",
    keywords: ["district structure", "drr", "district governor", "district rotaract representative"],
    content:
      "Rotaract clubs are organized into Rotary Districts. The District Rotaract Representative (DRR) leads the district Rotaract committee, representing all clubs in the district to the District Governor and Rotary International.",
    source: "Rotary International",
    isOfficialPolicy: true,
  },
];
