"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, ChevronRight, ChevronLeft, Share } from "lucide-react";
import { cn } from "@/lib/utils";
import { db } from "@/lib/database";

export function JoinUs() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "Rotaract Club of Coimbatore Millennium",
          text: "I just applied to join the Rotaract Club of Coimbatore Millennium! Check them out:",
          url: window.location.origin,
        });
      } else {
        navigator.clipboard.writeText(window.location.origin);
        alert("Link copied to clipboard!");
      }
    } catch (error) {
      console.log("Error sharing:", error);
    }
  };

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    dob: "",
    college: "",
    company: "",
    occupation: "",
    city: "",
    linkedin: "",
    instagram: "",
    skills: "",
    interests: "",
    motivation: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, 5));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step !== 5) {
      nextStep();
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Save to modular DB (Local Storage currently)
      await db.addApplication(formData);

      // Send email notification via FormSubmit
      await fetch("https://formsubmit.co/ajax/rtrafrazahmed@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `New Club Application from ${formData.fullName}`,
          _cc: "rtranirudhvijayan@gmail.com,rtrsreeshanmugapriya@gmail.com",
          ...formData,
        }),
      });
    } catch (error) {
      console.error("Error submitting form:", error);
    }

    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <>
      <section id="join" className="py-32 bg-millennium-dark relative flex flex-col items-center text-center">
        <div className="absolute inset-0 noise-bg" />
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-bold mb-6 max-w-4xl leading-tight"
        >
          Become the <span className="text-gradient-gold">Change.</span><br />
          Join the Millennium Family.
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl text-white/70 max-w-2xl mb-12"
        >
          Unlock your leadership potential, build lifelong friendships, and create a sustainable impact in the community.
        </motion.p>
        
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          onClick={() => setIsOpen(true)}
          className="relative px-12 py-6 rounded-full bg-millennium-accent text-millennium-dark font-bold text-xl transition-transform duration-300 hover:scale-105 shadow-[0_0_30px_rgba(255,209,102,0.4)] hover:shadow-[0_0_50px_rgba(255,209,102,0.6)] group"
        >
          <span className="relative z-10 flex items-center gap-2">
            Apply Now <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </span>
        </motion.button>
      </section>

      {/* Floating CTA */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-8 right-8 z-40 px-6 py-4 rounded-full bg-millennium-accent text-millennium-dark font-bold shadow-[0_0_20px_rgba(255,209,102,0.4)] hover:scale-105 transition-transform md:hidden"
          >
            Join Us
          </motion.button>
        )}
      </AnimatePresence>

      {/* Application Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-6"
          >
            <div className="absolute inset-0 bg-millennium-dark/80 backdrop-blur-2xl" />
            
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="relative w-full h-[100dvh] md:h-[85vh] max-h-[100dvh] md:max-h-[90vh] max-w-4xl bg-millennium-dark md:border border-white/10 md:rounded-3xl shadow-2xl flex flex-col overflow-hidden"
            >
              <button 
                onClick={() => { setIsOpen(false); setTimeout(() => { setStep(1); setIsSuccess(false); }, 500); }}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-20 w-9 h-9 md:w-10 md:h-10 rounded-full glass flex items-center justify-center text-white/50 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              {isSuccess ? (
                <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 text-center overflow-y-auto">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", bounce: 0.5 }}
                    className="w-24 h-24 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mb-6"
                  >
                    <CheckCircle2 size={48} />
                  </motion.div>
                  <h3 className="text-3xl font-bold mb-4">Application Submitted!</h3>
                  <p className="text-white/70 max-w-md mx-auto mb-8">
                    Thank you for your interest in joining the Rotaract Club of Coimbatore Millennium. Our team will review your application and contact you soon.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button 
                      onClick={() => setIsOpen(false)}
                      className="px-8 py-3 rounded-full bg-white text-millennium-dark font-medium hover:bg-white/90 transition-colors"
                    >
                      Return to Site
                    </button>
                    <button 
                      onClick={handleShare}
                      className="px-8 py-3 rounded-full bg-millennium-accent text-millennium-dark font-medium hover:scale-105 transition-transform flex items-center justify-center gap-2"
                    >
                      <Share size={18} /> Share on Socials
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
                  <div className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-8 md:p-12" data-lenis-prevent>
                    <div className="mb-6 md:mb-10 pr-10 md:pr-0">
                      <h3 className="text-2xl font-bold mb-2">Application Form</h3>
                      <p className="text-white/50 text-sm">Step {step} of 5</p>
                      
                      {/* Progress Bar */}
                      <div className="mt-4 h-1 w-full bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-millennium-accent transition-all duration-500 ease-out"
                          style={{ width: `${(step / 5) * 100}%` }}
                        />
                      </div>
                    </div>

                    <form id="join-form" onSubmit={handleSubmit} className="space-y-6">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={step}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.3 }}
                        >
                          {step === 1 && (
                            <div className="space-y-4">
                              <h4 className="text-xl font-semibold mb-6">Personal Information</h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <label className="text-sm text-white/70">Full Name</label>
                                  <input required type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-millennium-accent" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                  <label className="text-sm text-white/70">Date of Birth</label>
                                  <input required type="date" name="dob" value={formData.dob} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-millennium-accent" />
                                </div>
                                <div className="space-y-2">
                                  <label className="text-sm text-white/70">Email Address</label>
                                  <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-millennium-accent" placeholder="john@example.com" />
                                </div>
                                <div className="space-y-2">
                                  <label className="text-sm text-white/70">Phone Number</label>
                                  <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-millennium-accent" placeholder="+91 98765 43210" />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                  <label className="text-sm text-white/70">City of Residence</label>
                                  <input required type="text" name="city" value={formData.city} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-millennium-accent" placeholder="Coimbatore" />
                                </div>
                              </div>
                            </div>
                          )}

                          {step === 2 && (
                            <div className="space-y-4">
                              <h4 className="text-xl font-semibold mb-6">Education & Profession</h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <label className="text-sm text-white/70">College / University</label>
                                  <input type="text" name="college" value={formData.college} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-millennium-accent" placeholder="ABC College" />
                                </div>
                                <div className="space-y-2">
                                  <label className="text-sm text-white/70">Company (if working)</label>
                                  <input type="text" name="company" value={formData.company} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-millennium-accent" placeholder="XYZ Corp" />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                  <label className="text-sm text-white/70">Current Occupation / Course</label>
                                  <input type="text" name="occupation" value={formData.occupation} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-millennium-accent" placeholder="Software Engineer / B.Tech IT" />
                                </div>
                                <div className="space-y-2">
                                  <label className="text-sm text-white/70">LinkedIn Profile</label>
                                  <input type="text" name="linkedin" value={formData.linkedin} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-millennium-accent" placeholder="www.linkedin.com/in/johndoe" />
                                </div>
                                <div className="space-y-2">
                                  <label className="text-sm text-white/70">Instagram Handle</label>
                                  <input type="text" name="instagram" value={formData.instagram} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-millennium-accent" placeholder="@johndoe" />
                                </div>
                              </div>
                            </div>
                          )}

                          {step === 3 && (
                            <div className="space-y-4">
                              <h4 className="text-xl font-semibold mb-6">Skills & Interests</h4>
                              <div className="space-y-4">
                                <div className="space-y-2">
                                  <label className="text-sm text-white/70">What are your primary skills? (e.g. Design, Coding, Public Speaking)</label>
                                  <textarea rows={3} name="skills" value={formData.skills} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-millennium-accent resize-none" placeholder="List your skills..." />
                                </div>
                                <div className="space-y-2">
                                  <label className="text-sm text-white/70">What avenues of service interest you? (e.g. Environment, Healthcare)</label>
                                  <textarea rows={3} name="interests" value={formData.interests} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-millennium-accent resize-none" placeholder="Your interests..." />
                                </div>
                              </div>
                            </div>
                          )}

                          {step === 4 && (
                            <div className="space-y-4">
                              <h4 className="text-xl font-semibold mb-6">Motivation</h4>
                              <div className="space-y-4">
                                <div className="space-y-2">
                                  <label className="text-sm text-white/70">Why do you want to join Rotaract Club of Coimbatore Millennium?</label>
                                  <textarea required rows={6} name="motivation" value={formData.motivation} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-millennium-accent resize-none" placeholder="Share your motivation..." />
                                </div>
                              </div>
                            </div>
                          )}

                          {step === 5 && (
                            <div className="space-y-6">
                              <h4 className="text-xl font-semibold mb-2">Review Application</h4>
                              <p className="text-white/50 text-sm mb-6">Please ensure all details are correct before submitting.</p>
                              
                              <div className="bg-white/5 rounded-xl p-6 space-y-4 text-sm">
                                <div className="grid grid-cols-2 gap-4 border-b border-white/10 pb-4">
                                  <div>
                                    <span className="text-white/50 block">Name</span>
                                    <span>{formData.fullName || "-"}</span>
                                  </div>
                                  <div>
                                    <span className="text-white/50 block">Email</span>
                                    <span>{formData.email || "-"}</span>
                                  </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4 border-b border-white/10 pb-4">
                                  <div>
                                    <span className="text-white/50 block">Phone</span>
                                    <span>{formData.phone || "-"}</span>
                                  </div>
                                  <div>
                                    <span className="text-white/50 block">City</span>
                                    <span>{formData.city || "-"}</span>
                                  </div>
                                </div>
                                <div>
                                  <span className="text-white/50 block">Motivation</span>
                                  <p className="line-clamp-3">{formData.motivation || "-"}</p>
                                </div>
                              </div>
                            </div>
                          )}
                        </motion.div>
                      </AnimatePresence>
                    </form>
                  </div>

                  {/* Docked Bottom Actions */}
                  <div className="shrink-0 p-4 sm:p-6 md:p-8 bg-millennium-dark/95 backdrop-blur-md border-t border-white/10 flex justify-between items-center z-10">
                    <button
                      type="button"
                      onClick={prevStep}
                      className={cn(
                        "flex items-center gap-2 text-white/70 hover:text-white transition-colors font-medium text-sm md:text-base px-2 py-1",
                        step === 1 ? "opacity-0 pointer-events-none" : "opacity-100"
                      )}
                    >
                      <ChevronLeft size={20} /> Back
                    </button>
                    
                    <button
                      form="join-form"
                      type="submit"
                      disabled={isSubmitting}
                      className="px-6 md:px-8 py-2.5 md:py-3 rounded-full bg-millennium-accent text-millennium-dark font-semibold hover:scale-105 transition-transform flex items-center gap-2 disabled:opacity-50 disabled:hover:scale-100 text-sm md:text-base"
                    >
                      {isSubmitting ? "Submitting..." : step === 5 ? "Submit Application" : "Continue"}
                      {step !== 5 && <ChevronRight size={18} />}
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
