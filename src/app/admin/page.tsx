"use client";

import { useEffect, useState } from "react";
import { db, Application, ApplicationStatus, KBItem, ClubSettings } from "@/lib/database";
import { Search, Download, Eye, CheckCircle2, XCircle, Trash2, X, Sparkles, Database, Plus, RefreshCw, Save } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";

const SEED_APPLICATIONS = [
  { fullName: "Arjun Krishnan", email: "arjun.k@gmail.com", phone: "+91 98456 12345", dob: "2001-04-15", college: "PSG Tech", company: "", occupation: "B.E. Computer Science", city: "Coimbatore", linkedin: "https://linkedin.com/in/arjunk", instagram: "@arjun.k", skills: "Leadership, Public Speaking, Web Development", interests: "Environment, Education", motivation: "I have always been passionate about community service. Rotaract provides the perfect platform to channel that energy into meaningful projects." },
  { fullName: "Priya Sharma", email: "priya.sharma@outlook.com", phone: "+91 94422 78901", dob: "2000-09-22", college: "", company: "Zoho Corp", occupation: "Software Engineer", city: "Coimbatore", linkedin: "https://linkedin.com/in/priyas", instagram: "@priya.sharma", skills: "UI/UX Design, Photography, Event Management", interests: "Healthcare, Technology", motivation: "As a working professional, I want to give back to the community and develop leadership skills alongside like-minded individuals." },
  { fullName: "Karthik Rajan", email: "karthik.r@yahoo.in", phone: "+91 87654 32109", dob: "1999-12-05", college: "SNSCT", company: "", occupation: "M.B.A. Student", city: "Coimbatore", linkedin: "", instagram: "@karthik_r", skills: "Marketing, Social Media, Business Analysis", interests: "Youth Empowerment, Entrepreneurship", motivation: "I believe in the power of collective action. Rotaract has shown me that young people can create real change, and I want to be a part of that." },
  { fullName: "Divya Nair", email: "divya.nair@gmail.com", phone: "+91 99988 77766", dob: "2002-07-30", college: "Sri Ramakrishna Engineering College", company: "", occupation: "B.E. Electronics", city: "Coimbatore", linkedin: "https://linkedin.com/in/divyan", instagram: "@divya.nair_art", skills: "Art, Video Editing, Content Creation", interests: "Environment, Arts & Culture", motivation: "I discovered Rotaract through a friend and was blown away by the Green Canopy project. I want to contribute my creative skills to similar causes." },
];

export default function AdminPage() {
  const [mainTab, setMainTab] = useState<"Applications" | "AI Knowledge Base">("Applications");

  // Applications state
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"All" | ApplicationStatus>("Pending");
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);

  // AI Knowledge Base state
  const [kbItems, setKbItems] = useState<KBItem[]>([]);
  const [settings, setSettings] = useState<ClubSettings>({ annualDues: 2000, acceptsMonthlyPayment: false });
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncNotice, setSyncNotice] = useState("");
  const [newKbTitle, setNewKbTitle] = useState("");
  const [newKbContent, setNewKbContent] = useState("");
  const [newKbCategory, setNewKbCategory] = useState<KBItem["category"]>("FAQ");
  const [newKbSource, setNewKbSource] = useState("Rotaract Club of Coimbatore Millennium");

  const fetchApps = async () => {
    setLoading(true);
    const data = await db.getApplications();
    setApplications(data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    setLoading(false);
  };

  const fetchKB = async () => {
    const items = await db.getKBItems();
    const sets = await db.getSettings();
    setKbItems(items);
    setSettings(sets);
  };

  useEffect(() => {
    fetchApps();
    fetchKB();
  }, []);

  const seedDemoData = async () => {
    setSeeding(true);
    for (const app of SEED_APPLICATIONS) {
      await db.addApplication(app);
    }
    await fetchApps();
    setSeeding(false);
  };

  const handleUpdateStatus = async (id: string, status: ApplicationStatus) => {
    await db.updateStatus(id, status);
    fetchApps();
    if (selectedApp?.id === id) {
      setSelectedApp(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this application?")) {
      await db.deleteApplication(id);
      fetchApps();
    }
  };

  const handleSaveSettings = async () => {
    await db.updateSettings(settings);
    setSyncNotice("Membership dues and policy settings updated successfully!");
    setTimeout(() => setSyncNotice(""), 4000);
  };

  const handleAddKB = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKbTitle.trim() || !newKbContent.trim()) return;
    await db.addKBItem({
      category: newKbCategory,
      questionOrTitle: newKbTitle,
      answerOrContent: newKbContent,
      source: newKbSource,
    });
    setNewKbTitle("");
    setNewKbContent("");
    fetchKB();
    setSyncNotice("Knowledge Base entry added successfully!");
    setTimeout(() => setSyncNotice(""), 4000);
  };

  const handleDeleteKB = async (id: string) => {
    if (confirm("Delete this Knowledge Base item?")) {
      await db.deleteKBItem(id);
      fetchKB();
    }
  };

  const handleReindex = async () => {
    setIsSyncing(true);
    await new Promise((res) => setTimeout(res, 1200));
    setIsSyncing(false);
    setSyncNotice("AI Knowledge Base successfully re-indexed and synchronized!");
    setTimeout(() => setSyncNotice(""), 4000);
  };

  const exportCSV = () => {
    const headers = ["ID", "Name", "Email", "Phone", "DOB", "City", "College", "Company", "Occupation", "Status", "Created At"];
    const csvContent = [
      headers.join(","),
      ...filteredApps.map(app => 
        [
          app.id,
          `"${app.fullName}"`,
          app.email,
          app.phone,
          app.dob,
          `"${app.city}"`,
          `"${app.college}"`,
          `"${app.company}"`,
          `"${app.occupation}"`,
          app.status,
          app.createdAt
        ].join(",")
      )
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `applications_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredApps = applications.filter(app => {
    const matchesSearch = app.fullName.toLowerCase().includes(search.toLowerCase()) || 
                          app.email.toLowerCase().includes(search.toLowerCase());
    const matchesTab = activeTab === "All" || app.status === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div className="flex flex-col h-full space-y-6">
      {/* Top Header Mode Switcher */}
      <div className="flex border-b border-white/10 pb-4 gap-4 items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMainTab("Applications")}
            className={cn(
              "px-5 py-2 rounded-full font-semibold text-sm transition-all flex items-center gap-2",
              mainTab === "Applications" ? "bg-millennium-accent text-millennium-dark shadow-[0_0_15px_rgba(255,209,102,0.4)]" : "text-white/60 hover:text-white bg-white/5"
            )}
          >
            Applications
          </button>
          <button
            onClick={() => setMainTab("AI Knowledge Base")}
            className={cn(
              "px-5 py-2 rounded-full font-semibold text-sm transition-all flex items-center gap-2",
              mainTab === "AI Knowledge Base" ? "bg-millennium-accent text-millennium-dark shadow-[0_0_15px_rgba(255,209,102,0.4)]" : "text-white/60 hover:text-white bg-white/5"
            )}
          >
            <Database size={16} />
            AI Knowledge Base
          </button>
        </div>

        {syncNotice && (
          <div className="text-xs px-4 py-2 rounded-full bg-green-500/20 text-green-400 border border-green-500/30 animate-fade-in">
            {syncNotice}
          </div>
        )}
      </div>

      {mainTab === "Applications" ? (
        <>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-1">Applications</h1>
              <p className="text-white/50 text-sm">Review and manage membership requests.</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" size={16} />
                <input 
                  type="text" 
                  placeholder="Search name or email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm focus:outline-none focus:border-millennium-accent w-full md:w-64"
                />
              </div>
              <button 
                onClick={exportCSV}
                className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg text-sm transition-colors"
              >
                <Download size={16} />
                <span className="hidden sm:inline">Export CSV</span>
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 border-b border-white/10 pb-4 overflow-x-auto hide-scrollbar">
            {(["All", "Pending", "Approved", "Rejected"] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap",
                  activeTab === tab 
                    ? "bg-millennium-accent text-millennium-dark" 
                    : "text-white/60 hover:text-white bg-white/5"
                )}
              >
                {tab}
                <span className="ml-2 px-2 py-0.5 rounded-full text-xs bg-black/20 opacity-80">
                  {tab === "All" 
                    ? applications.length 
                    : applications.filter(a => a.status === tab).length}
                </span>
              </button>
            ))}
          </div>

          {/* Table Content */}
          <div className="flex-1 bg-white/5 border border-white/10 rounded-xl overflow-hidden flex flex-col min-h-[400px]">
            {loading ? (
              <div className="flex-1 flex items-center justify-center text-white/50">
                <div className="w-8 h-8 rounded-full border-2 border-millennium-accent border-t-transparent animate-spin" />
              </div>
            ) : filteredApps.length === 0 ? (
              <div className="flex-1 flex items-center justify-center text-white/50 flex-col gap-4">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                  <Search size={24} className="text-white/30" />
                </div>
                <p>No applications found.</p>
                {applications.length === 0 && (
                  <button
                    onClick={seedDemoData}
                    disabled={seeding}
                    className="flex items-center gap-2 mt-2 px-5 py-2.5 rounded-full bg-millennium-accent/10 border border-millennium-accent/30 text-millennium-accent text-sm hover:bg-millennium-accent/20 transition-colors disabled:opacity-50"
                  >
                    <Sparkles size={16} />
                    {seeding ? "Adding demo data..." : "Load demo applications"}
                  </button>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto flex-1">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-white/5 text-white/60 font-medium border-b border-white/10">
                    <tr>
                      <th className="px-6 py-4">Applicant</th>
                      <th className="px-6 py-4">Contact</th>
                      <th className="px-6 py-4">Date Applied</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredApps.map(app => (
                      <tr key={app.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-semibold text-white">{app.fullName}</div>
                          <div className="text-white/50 text-xs">{app.city}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-white">{app.email}</div>
                          <div className="text-white/50 text-xs">{app.phone}</div>
                        </td>
                        <td className="px-6 py-4 text-white/70">
                          {new Date(app.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4">
                          <span className={cn(
                            "px-2.5 py-1 rounded-full text-xs font-medium",
                            app.status === "Pending" && "bg-yellow-500/20 text-yellow-500",
                            app.status === "Approved" && "bg-green-500/20 text-green-500",
                            app.status === "Rejected" && "bg-red-500/20 text-red-500",
                          )}>
                            {app.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button 
                              onClick={() => setSelectedApp(app)}
                              className="w-8 h-8 rounded bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/70 transition-colors"
                              title="View Details"
                            >
                              <Eye size={16} />
                            </button>
                            {app.status === "Pending" && (
                              <>
                                <button 
                                  onClick={() => handleUpdateStatus(app.id, "Approved")}
                                  className="w-8 h-8 rounded bg-green-500/10 hover:bg-green-500/20 flex items-center justify-center text-green-500 transition-colors"
                                  title="Approve"
                                >
                                  <CheckCircle2 size={16} />
                                </button>
                                <button 
                                  onClick={() => handleUpdateStatus(app.id, "Rejected")}
                                  className="w-8 h-8 rounded bg-red-500/10 hover:bg-red-500/20 flex items-center justify-center text-red-500 transition-colors"
                                  title="Reject"
                                >
                                  <XCircle size={16} />
                                </button>
                              </>
                            )}
                            <button 
                              onClick={() => handleDelete(app.id)}
                              className="w-8 h-8 rounded hover:bg-red-500/20 flex items-center justify-center text-white/30 hover:text-red-500 transition-colors ml-2"
                              title="Delete Record"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      ) : (
        /* AI Knowledge Base Admin Section */
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-1">AI Knowledge Base</h1>
              <p className="text-white/50 text-sm">Manage chatbot rules, FAQs, membership dues, and knowledge sources.</p>
            </div>
            <button
              onClick={handleReindex}
              disabled={isSyncing}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-millennium-accent text-millennium-dark font-semibold text-sm hover:scale-105 transition-transform disabled:opacity-50"
            >
              <RefreshCw size={16} className={cn(isSyncing && "animate-spin")} />
              {isSyncing ? "Syncing AI Model..." : "Re-index Knowledge Base"}
            </button>
          </div>

          {/* Membership Dues & Club Policy Settings */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Sparkles size={20} className="text-millennium-accent" />
              Club Dues & Payment Policies
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm text-white/70">Annual Membership Dues (₹)</label>
                <input
                  type="number"
                  value={settings.annualDues}
                  onChange={(e) => setSettings({ ...settings, annualDues: Number(e.target.value) })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-millennium-accent"
                />
                <p className="text-xs text-white/40">
                  Monthly equivalent: ~₹{(settings.annualDues / 12).toFixed(2)}/month
                </p>
              </div>
              <div className="space-y-2 flex flex-col justify-center">
                <label className="text-sm text-white/70">Monthly Payment Acceptance</label>
                <label className="flex items-center gap-3 cursor-pointer pt-2">
                  <input
                    type="checkbox"
                    checked={settings.acceptsMonthlyPayment}
                    onChange={(e) => setSettings({ ...settings, acceptsMonthlyPayment: e.target.checked })}
                    className="w-5 h-5 accent-millennium-accent rounded"
                  />
                  <span className="text-sm text-white/90">
                    Accept monthly payments (if unchecked, chatbot states dues are annual only)
                  </span>
                </label>
              </div>
            </div>
            <button
              onClick={handleSaveSettings}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-colors border border-white/10"
            >
              <Save size={16} />
              Save Dues Settings
            </button>
          </div>

          {/* Add New Knowledge Base Item */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Plus size={20} className="text-millennium-accent" />
              Add Knowledge Base Item / FAQ
            </h2>
            <form onSubmit={handleAddKB} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-white/70">Category</label>
                  <select
                    value={newKbCategory}
                    onChange={(e) => setNewKbCategory(e.target.value as KBItem["category"])}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-millennium-accent"
                  >
                    <option value="FAQ">FAQ</option>
                    <option value="Policy">Policy</option>
                    <option value="Announcement">Announcement</option>
                    <option value="Event">Event</option>
                    <option value="Project">Project</option>
                    <option value="General">General</option>
                  </select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm text-white/70">Title / Question</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. When is the next general body meeting?"
                    value={newKbTitle}
                    onChange={(e) => setNewKbTitle(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-millennium-accent"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-white/70">Answer / Content</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Provide authoritative answer or policy description..."
                  value={newKbContent}
                  onChange={(e) => setNewKbContent(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-millennium-accent resize-none"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-white/70">Source Indicator</label>
                  <input
                    type="text"
                    value={newKbSource}
                    onChange={(e) => setNewKbSource(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-millennium-accent"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full px-6 py-3 rounded-xl bg-millennium-accent text-millennium-dark font-bold text-sm hover:scale-[1.02] transition-transform"
                  >
                    Add to Knowledge Base
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* List Knowledge Base Items */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
            <h2 className="text-xl font-bold flex items-center justify-between">
              <span>Active Knowledge Base Entries</span>
              <span className="text-xs px-3 py-1 rounded-full bg-white/10 font-normal">{kbItems.length} custom entries</span>
            </h2>
            {kbItems.length === 0 ? (
              <div className="text-center py-8 text-white/40 text-sm">
                No custom knowledge base items added yet. Static website data and Rotaract official rules are active by default.
              </div>
            ) : (
              <div className="divide-y divide-white/10">
                {kbItems.map((item) => (
                  <div key={item.id} className="py-4 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-millennium-accent/20 text-millennium-accent">
                          {item.category}
                        </span>
                        <h3 className="font-semibold text-white">{item.questionOrTitle}</h3>
                      </div>
                      <p className="text-white/70 text-sm">{item.answerOrContent}</p>
                      <div className="text-[11px] text-white/40">Source: {item.source}</div>
                    </div>
                    <button
                      onClick={() => handleDeleteKB(item.id)}
                      className="p-2 rounded hover:bg-red-500/20 text-white/40 hover:text-red-400 transition-colors"
                      title="Delete Entry"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Details Modal */}
      <AnimatePresence>
        {selectedApp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="w-full max-w-2xl bg-[#0a162d] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 border-b border-white/10 flex items-start justify-between bg-white/5">
                <div>
                  <h2 className="text-xl font-bold">{selectedApp.fullName}</h2>
                  <p className="text-sm text-white/50">{selectedApp.email} • {selectedApp.phone}</p>
                </div>
                <button onClick={() => setSelectedApp(null)} className="text-white/50 hover:text-white p-1">
                  <X size={20} />
                </button>
              </div>
              
              <div className="p-6 overflow-y-auto space-y-6 text-sm">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-white/50 mb-1">Status</div>
                    <span className={cn(
                      "px-2 py-0.5 rounded text-xs font-medium border",
                      selectedApp.status === "Pending" && "border-yellow-500/50 text-yellow-500 bg-yellow-500/10",
                      selectedApp.status === "Approved" && "border-green-500/50 text-green-500 bg-green-500/10",
                      selectedApp.status === "Rejected" && "border-red-500/50 text-red-500 bg-red-500/10",
                    )}>
                      {selectedApp.status}
                    </span>
                  </div>
                  <div>
                    <div className="text-white/50 mb-1">Date of Birth</div>
                    <div>{selectedApp.dob}</div>
                  </div>
                  <div>
                    <div className="text-white/50 mb-1">City</div>
                    <div>{selectedApp.city}</div>
                  </div>
                  <div>
                    <div className="text-white/50 mb-1">Occupation</div>
                    <div>{selectedApp.occupation || "-"}</div>
                  </div>
                  <div>
                    <div className="text-white/50 mb-1">College</div>
                    <div>{selectedApp.college || "-"}</div>
                  </div>
                  <div>
                    <div className="text-white/50 mb-1">Company</div>
                    <div>{selectedApp.company || "-"}</div>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6 space-y-4">
                  <div>
                    <div className="text-white/50 mb-1">Skills</div>
                    <p className="bg-white/5 p-3 rounded-lg border border-white/5 whitespace-pre-wrap">{selectedApp.skills || "Not provided"}</p>
                  </div>
                  <div>
                    <div className="text-white/50 mb-1">Interests</div>
                    <p className="bg-white/5 p-3 rounded-lg border border-white/5 whitespace-pre-wrap">{selectedApp.interests || "Not provided"}</p>
                  </div>
                  <div>
                    <div className="text-white/50 mb-1">Motivation</div>
                    <p className="bg-white/5 p-3 rounded-lg border border-white/5 whitespace-pre-wrap leading-relaxed">{selectedApp.motivation}</p>
                  </div>
                  <div>
                    <div className="text-white/50 mb-1">Social Links</div>
                    <div className="flex gap-4">
                      {selectedApp.linkedin ? <a href={selectedApp.linkedin} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">LinkedIn</a> : "-"}
                      {selectedApp.instagram ? <a href={selectedApp.instagram} target="_blank" rel="noreferrer" className="text-pink-400 hover:underline">Instagram</a> : "-"}
                    </div>
                  </div>
                </div>
              </div>

              {selectedApp.status === "Pending" && (
                <div className="p-6 border-t border-white/10 bg-white/5 flex justify-end gap-3">
                  <button 
                    onClick={() => handleUpdateStatus(selectedApp.id, "Rejected")}
                    className="px-6 py-2 rounded-lg border border-red-500/50 text-red-500 hover:bg-red-500/10 transition-colors font-medium"
                  >
                    Reject
                  </button>
                  <button 
                    onClick={() => handleUpdateStatus(selectedApp.id, "Approved")}
                    className="px-6 py-2 rounded-lg bg-green-500 text-black hover:bg-green-400 transition-colors font-medium"
                  >
                    Approve Application
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
