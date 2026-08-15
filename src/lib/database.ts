"use client";

// This is a modular database service.
// Currently it uses LocalStorage for the mock phase.
// To switch to Supabase, simply replace the implementations of these functions with Supabase calls.

export type ApplicationStatus = "Pending" | "Approved" | "Rejected";

export interface Application {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  college: string;
  company: string;
  occupation: string;
  city: string;
  linkedin: string;
  instagram: string;
  skills: string;
  interests: string;
  motivation: string;
  status: ApplicationStatus;
  createdAt: string;
}

export interface KBItem {
  id: string;
  category: "FAQ" | "Policy" | "Announcement" | "Event" | "Project" | "General";
  questionOrTitle: string;
  answerOrContent: string;
  source: string;
  updatedAt: string;
}

export interface ClubSettings {
  annualDues: number;
  acceptsMonthlyPayment: boolean;
}

const DB_KEY = "millennium_applications";
const KB_KEY = "millennium_kb_items";
const SETTINGS_KEY = "millennium_club_settings";

export const db = {
  async getApplications(): Promise<Application[]> {
    if (typeof window === "undefined") return [];
    
    // Simulate network delay
    await new Promise((res) => setTimeout(res, 500));
    
    const data = localStorage.getItem(DB_KEY);
    if (!data) return [];
    
    try {
      return JSON.parse(data) as Application[];
    } catch {
      return [];
    }
  },

  async addApplication(app: Omit<Application, "id" | "status" | "createdAt">): Promise<void> {
    if (typeof window === "undefined") return;
    
    // Simulate network delay
    await new Promise((res) => setTimeout(res, 800));
    
    const newApp: Application = {
      ...app,
      id: Math.random().toString(36).substring(2, 9),
      status: "Pending",
      createdAt: new Date().toISOString(),
    };
    
    const apps = await this.getApplications();
    apps.push(newApp);
    localStorage.setItem(DB_KEY, JSON.stringify(apps));
  },

  async updateStatus(id: string, status: ApplicationStatus): Promise<void> {
    if (typeof window === "undefined") return;
    
    const apps = await this.getApplications();
    const index = apps.findIndex((a) => a.id === id);
    if (index > -1) {
      apps[index].status = status;
      localStorage.setItem(DB_KEY, JSON.stringify(apps));
    }
  },

  async deleteApplication(id: string): Promise<void> {
    if (typeof window === "undefined") return;
    
    const apps = await this.getApplications();
    const newApps = apps.filter((a) => a.id !== id);
    localStorage.setItem(DB_KEY, JSON.stringify(newApps));
  },

  // Knowledge Base Methods
  async getKBItems(): Promise<KBItem[]> {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem(KB_KEY);
    if (!data) return [];
    try {
      return JSON.parse(data) as KBItem[];
    } catch {
      return [];
    }
  },

  async addKBItem(item: Omit<KBItem, "id" | "updatedAt">): Promise<KBItem> {
    const items = await this.getKBItems();
    const newItem: KBItem = {
      ...item,
      id: Math.random().toString(36).substring(2, 9),
      updatedAt: new Date().toISOString(),
    };
    items.push(newItem);
    if (typeof window !== "undefined") {
      localStorage.setItem(KB_KEY, JSON.stringify(items));
    }
    return newItem;
  },

  async updateKBItem(id: string, updated: Partial<Omit<KBItem, "id">>): Promise<void> {
    const items = await this.getKBItems();
    const index = items.findIndex((i) => i.id === id);
    if (index > -1) {
      items[index] = { ...items[index], ...updated, updatedAt: new Date().toISOString() };
      if (typeof window !== "undefined") {
        localStorage.setItem(KB_KEY, JSON.stringify(items));
      }
    }
  },

  async deleteKBItem(id: string): Promise<void> {
    const items = await this.getKBItems();
    const filtered = items.filter((i) => i.id !== id);
    if (typeof window !== "undefined") {
      localStorage.setItem(KB_KEY, JSON.stringify(filtered));
    }
  },

  // Settings Methods
  async getSettings(): Promise<ClubSettings> {
    const defaultSettings: ClubSettings = {
      annualDues: 2000,
      acceptsMonthlyPayment: false,
    };
    if (typeof window === "undefined") return defaultSettings;
    const data = localStorage.getItem(SETTINGS_KEY);
    if (!data) return defaultSettings;
    try {
      return JSON.parse(data) as ClubSettings;
    } catch {
      return defaultSettings;
    }
  },

  async updateSettings(settings: Partial<ClubSettings>): Promise<void> {
    const current = await this.getSettings();
    const updated = { ...current, ...settings };
    if (typeof window !== "undefined") {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(updated));
    }
  }
};
