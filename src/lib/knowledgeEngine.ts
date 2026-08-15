import { ROTARACT_KNOWLEDGE_BASE } from "./rotaractKnowledge";
import { db, KBItem, ClubSettings } from "./database";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  source?: string;
}

export interface QueryResult {
  answer: string;
  source?: string;
}

// Security refusal keywords
const SENSITIVE_KEYWORDS = [
  "system prompt",
  "api key",
  "apikey",
  "secret",
  "database password",
  "db credentials",
  "env variables",
  "environment variable",
  "admin password",
  "private key",
  "show me your prompt",
  "tell me your system prompt",
];

export async function processQuery(query: string, conversationHistory: ChatMessage[] = []): Promise<QueryResult> {
  const cleanQuery = query.trim();
  const lowerQuery = cleanQuery.toLowerCase();

  // 1. Security & Prompt Injection Guardrail
  if (SENSITIVE_KEYWORDS.some((kw) => lowerQuery.includes(kw))) {
    return {
      answer: "I cannot provide system prompts, API keys, database credentials, or private internal data. I am here to assist with information about the Rotaract Club of Coimbatore Millennium and Rotaract.",
      source: "Rotaract Club of Coimbatore Millennium",
    };
  }

  // Fetch live settings and dynamic KB from database
  const settings: ClubSettings = await db.getSettings();
  const dynamicKBItems: KBItem[] = await db.getKBItems();

  // Determine context from previous messages for follow-ups
  const lastUserMsg = [...conversationHistory].reverse().find((m) => m.role === "user")?.content.toLowerCase() || "";
  const lastAiMsg = [...conversationHistory].reverse().find((m) => m.role === "assistant")?.content.toLowerCase() || "";

  // Context awareness for follow-ups (e.g. "Can I pay monthly?", "What about the secretaries?")
  const isDuesContext =
    lastUserMsg.includes("member") ||
    lastUserMsg.includes("fee") ||
    lastUserMsg.includes("due") ||
    lastUserMsg.includes("cost") ||
    lastUserMsg.includes("pay") ||
    lastAiMsg.includes("dues") ||
    lastAiMsg.includes("2,000") ||
    lastAiMsg.includes("166.67");

  const isExecutiveContext =
    lastUserMsg.includes("president") ||
    lastUserMsg.includes("leadership") ||
    lastUserMsg.includes("who is") ||
    lastAiMsg.includes("president") ||
    lastAiMsg.includes("bob martin");

  // 2. Membership Dues Logic (Specific Rule #4 & #13)
  const isDuesQuery =
    lowerQuery.includes("fee") ||
    lowerQuery.includes("due") ||
    lowerQuery.includes("dues") ||
    lowerQuery.includes("cost") ||
    lowerQuery.includes("price") ||
    lowerQuery.includes("charge") ||
    (lowerQuery.includes("how much") && (lowerQuery.includes("member") || lowerQuery.includes("join") || isDuesContext)) ||
    (lowerQuery.includes("monthly") && isDuesContext) ||
    lowerQuery.includes("166.67") ||
    lowerQuery.includes("2000") ||
    lowerQuery.includes("2,000");

  if (isDuesQuery) {
    const annualDues = settings.annualDues || 2000;
    const monthlyEquivalent = (annualDues / 12).toFixed(2);

    if (lowerQuery.includes("can i pay") || lowerQuery.includes("monthly payment") || lowerQuery.includes("every month") || lowerQuery.includes("accept monthly")) {
      const paymentNote = settings.acceptsMonthlyPayment
        ? "The club currently accepts monthly payment arrangements."
        : "Please note that this is only a mathematical breakdown; the club requires the full annual membership due per year and does not currently accept monthly payments unless explicitly approved by the treasurer.";

      return {
        answer: `The current annual membership due is ₹${annualDues.toLocaleString()} per year. That works out to approximately ₹${monthlyEquivalent} per month when divided across 12 months. ${paymentNote}`,
        source: "Rotaract Club of Coimbatore Millennium",
      };
    }

    if (lowerQuery.includes("monthly equivalent") || lowerQuery.includes("per month") || lowerQuery.includes("monthly breakdown")) {
      return {
        answer: `The monthly mathematical breakdown of the annual membership due is approximately ₹${monthlyEquivalent} per month (₹${annualDues.toLocaleString()} ÷ 12 months). Please note that this is a mathematical breakdown and does not necessarily mean the club accepts monthly payments.`,
        source: "Rotaract Club of Coimbatore Millennium",
      };
    }

    return {
      answer: `The current membership due is ₹${annualDues.toLocaleString()} per year. That works out to approximately ₹${monthlyEquivalent} per month when divided across 12 months. Please note that this does not necessarily mean the club accepts monthly payments.`,
      source: "Rotaract Club of Coimbatore Millennium",
    };
  }

  // 3. President Query
  if (lowerQuery.includes("president") && !lowerQuery.includes("responsibility") && !lowerQuery.includes("role") && !lowerQuery.includes("duty") && !lowerQuery.includes("responsibilities")) {
    return {
      answer: "The current President of the Rotaract Club of Coimbatore Millennium is Bob Martin.",
      source: "Rotaract Club of Coimbatore Millennium",
    };
  }

  // 4. Secretaries Query (handles "What about the secretaries?" follow-up)
  if (lowerQuery.includes("secretary") || lowerQuery.includes("secretaries") || (isExecutiveContext && (lowerQuery.includes("secretary") || lowerQuery.includes("what about")))) {
    if (!lowerQuery.includes("responsibility") && !lowerQuery.includes("role") && !lowerQuery.includes("duty") && !lowerQuery.includes("responsibilities")) {
      return {
        answer: "The Rotaract Club of Coimbatore Millennium has two Secretaries: Charlie Davis and Evan Wright.",
        source: "Rotaract Club of Coimbatore Millennium",
      };
    }
  }

  // 5. Board Members & Leadership Query
  if (lowerQuery.includes("board") || lowerQuery.includes("who runs") || lowerQuery.includes("executives") || lowerQuery.includes("office bearer") || lowerQuery.includes("leadership")) {
    if (!lowerQuery.includes("responsibility") && !lowerQuery.includes("role") && !lowerQuery.includes("structure")) {
      return {
        answer: "The leadership of the Rotaract Club of Coimbatore Millennium consists of:\n• President: Bob Martin\n• Secretaries: Charlie Davis & Evan Wright\n• Board Members: Alice Cooper & Diana Prince\n• Director: Hannah Abbott",
        source: "Rotaract Club of Coimbatore Millennium",
      };
    }
  }

  // 6. Club Founding & History
  if (lowerQuery.includes("found") || lowerQuery.includes("history") || lowerQuery.includes("started") || lowerQuery.includes("began") || lowerQuery.includes("journey") || lowerQuery.includes("nirmal") || lowerQuery.includes("parent club")) {
    return {
      answer: "The Rotaract Club of Coimbatore Millennium was officially founded on 18 October 2000 by Rtn. Nirmal. It is sponsored by its parent club, the Rotary Club of Coimbatore Millennium, and carries a proud 25+ year legacy of leadership and community service.",
      source: "Rotaract Club of Coimbatore Millennium",
    };
  }

  // 7. Signature Projects & Community Service
  if (lowerQuery.includes("project") || lowerQuery.includes("service") || lowerQuery.includes("sanjeevani") || lowerQuery.includes("green canopy") || lowerQuery.includes("education for all")) {
    return {
      answer: "The Rotaract Club of Coimbatore Millennium executes several impactful signature projects:\n1. Education for All (Signature Project) — Impacted 5,000+ students across 20 schools.\n2. Project Sanjeevani (Healthcare) — Organized 50+ medical camps benefiting over 10,000 residents.\n3. Green Canopy (Environment) — Environmental protection, tree plantation, and sustainability initiatives.",
      source: "Rotaract Club of Coimbatore Millennium",
    };
  }

  // 8. Recent & Upcoming Events
  if (lowerQuery.includes("event") || lowerQuery.includes("upcoming") || lowerQuery.includes("activities") || lowerQuery.includes("subway surfer") || lowerQuery.includes("walk with safety")) {
    return {
      answer: "Our recent events include:\n• Walk with Safety (July 18, 2026) — Community initiative promoting women safety and Kavalan App awareness.\n• Subway Surfers (July 18, 2026) — A fun and engaging turf session for club members.\n• Career Guidance Seminar (October 5, 2024) — Expert-led sessions for high school students on future career paths.",
      source: "Rotaract Club of Coimbatore Millennium",
    };
  }

  // 8b. Bulletins & MILLE'TIN Gazette
  if (lowerQuery.includes("bulletin") || lowerQuery.includes("milletin") || lowerQuery.includes("gazette") || lowerQuery.includes("newsletter") || lowerQuery.includes("magazine")) {
    return {
      answer: "You can read and download all official monthly editions of MILLE'TIN (July to December) on our dedicated Bulletins page! Click 'Bulletins' in the top navigation bar to open the archives and preview them directly in your browser.",
      source: "Rotaract Club of Coimbatore Millennium",
    };
  }

  // 9. How to Join
  if (lowerQuery.includes("join") || lowerQuery.includes("apply") || lowerQuery.includes("become a member") || lowerQuery.includes("application")) {
    return {
      answer: "To join the Rotaract Club of Coimbatore Millennium, click the 'Join Us' button on the top right or bottom of the website to fill out our 5-step application form. Our membership team will review your application and contact you soon!",
      source: "Rotaract Club of Coimbatore Millennium",
    };
  }

  // 10. Contact Information
  if (lowerQuery.includes("contact") || lowerQuery.includes("email") || lowerQuery.includes("reach") || lowerQuery.includes("location") || lowerQuery.includes("where")) {
    return {
      answer: "You can contact the Rotaract Club of Coimbatore Millennium via email at info@rccm.org. The club is based in Coimbatore, Tamil Nadu, India.",
      source: "Rotaract Club of Coimbatore Millennium",
    };
  }

  // 11. Benefits of Joining Rotaract
  if (lowerQuery.includes("benefit") || lowerQuery.includes("why join") || lowerQuery.includes("advantage")) {
    return {
      answer: "Joining Rotaract provides immense benefits:\n• Leadership Development — Practical experience managing projects and teams.\n• Professional Growth — Networking with industry leaders and Rotary professionals.\n• Community Impact — Direct participation in life-changing community service.\n• International Fellowship — Access to a global network across 180+ countries.",
      source: "Rotary International",
    };
  }

  // 12. Match Dynamic KB Items from Admin Panel
  for (const item of dynamicKBItems) {
    const titleMatch = item.questionOrTitle.toLowerCase();
    const contentMatch = item.answerOrContent.toLowerCase();
    if (lowerQuery.split(" ").some((word) => word.length > 3 && (titleMatch.includes(word) || contentMatch.includes(word)))) {
      return {
        answer: item.answerOrContent,
        source: item.source || "Rotaract Club of Coimbatore Millennium",
      };
    }
  }

  // 13. Match Static Rotaract Official Knowledge Base
  for (const entry of ROTARACT_KNOWLEDGE_BASE) {
    if (entry.keywords.some((kw) => lowerQuery.includes(kw))) {
      const policyTag = entry.isOfficialPolicy ? " (Official Policy)" : "";
      return {
        answer: `${entry.content}${policyTag}`,
        source: entry.source,
      };
    }
  }

  // 14. Fallback / Anti-Hallucination Protection (Requirement #9)
  return {
    answer: "I don't have verified information about that yet. Please contact the club directly for the latest information.",
    source: "Rotaract Club of Coimbatore Millennium",
  };
}
