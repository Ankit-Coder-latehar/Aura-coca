import React, { useState, useEffect, useRef } from "react";
import { Phone, Mail, Clock, MapPin, Send } from "lucide-react";
import gsap from "gsap";
import confetti from "canvas-confetti";
import FloatingLeaves from "../components/FloatingLeaves";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    eventDate: "",
    guestCount: "100",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const infoRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      infoRef.current.children,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: "power2.out" }
    );
    if (formRef.current) {
      gsap.fromTo(
        formRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: "power2.out" }
      );
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (formData.firstName && formData.phone) {
      try {
        // Submit details to Formspree (replace 'xoqgrney' with actual Formspree ID)
        const response = await fetch("https://formspree.io/f/xzdlwyov", {
          method: "POST",
          headers: {
            "Accept": "application/json",
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            firstName: formData.firstName,
            lastName: formData.lastName,
            phone: formData.phone,
            email: formData.email,
            eventDate: formData.eventDate,
            guestCount: formData.guestCount,
            message: formData.message
          })
        });

        if (response.ok) {
          setSubmitted(true);
          // Trigger confetti! This makes the website feel extremely attractive and pleasant.
          confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 },
            colors: ["#10B981", "#0F3D26", "#FCFBF7", "#D4AF37"],
          });
          setTimeout(() => {
            setSubmitted(false);
            setFormData({
              firstName: "",
              lastName: "",
              phone: "",
              email: "",
              eventDate: "",
              guestCount: "100",
              message: "",
            });
          }, 6000);
        } else {
          alert("Submission failed. Please try again or contact us directly!");
        }
      } catch (err) {
        console.error("Formspree Error:", err);
        alert("An error occurred. Please try again or contact us directly!");
      }
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FAFAF9] text-slate-900 pt-32 pb-24 px-6 md:px-12">
      <FloatingLeaves />

      {/* Ambient background glows */}
      <div className="glow-blob w-96 h-96 bg-emerald-500/10 top-10 left-10"></div>
      <div className="glow-blob w-96 h-96 bg-amber-500/10 bottom-10 right-10"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-amber-100 text-amber-800 px-4 py-1.5 rounded-full text-sm font-bold tracking-wider uppercase inline-block border border-amber-200 mb-4 shadow-sm">
            Connect
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-slate-900 mb-6">
            Get In Touch
          </h1>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            Ready to treat your guests to premium engraved coconuts? Fill out the form or reach us directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Support Info */}
          <div ref={infoRef} className="lg:col-span-5 flex flex-col space-y-8">

            <div className="bg-gradient-to-br from-emerald-900 via-emerald-950 to-slate-950 border border-emerald-800 text-white rounded-[30px] p-8 shadow-xl flex flex-col space-y-6">
              <h2 className="font-serif text-2xl font-bold text-amber-400">Contact Details</h2>

              <div className="flex items-center space-x-4">
                <div className="bg-white/10 p-3 rounded-full text-amber-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-300 uppercase tracking-widest font-semibold">Call or WhatsApp</p>
                  <a href="tel:+919538648911" className="text-lg font-bold hover:text-amber-400 transition-colors">+91 95386 48911</a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-white/10 p-3 rounded-full text-amber-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-300 uppercase tracking-widest font-semibold">Email Address</p>
                  <a href="mailto:hello@auracoco.in" className="text-lg font-bold hover:text-amber-400 transition-colors">hello@auracoco.in</a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-white/10 p-3 rounded-full text-amber-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-300 uppercase tracking-widest font-semibold">Service Area</p>
                  <p className="text-lg font-bold">Bangalore City, Karnataka</p>
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="glass-card bg-white border border-slate-200/80 rounded-[30px] p-8 shadow-md flex flex-col space-y-6">
              <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center">
                <Clock className="w-6 h-6 text-amber-600 mr-3" /> Working Hours
              </h2>
              <div className="space-y-3 text-sm text-slate-600 font-medium">
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span>Monday - Friday</span>
                  <span className="font-bold text-slate-900">8:30 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday - Sunday</span>
                  <span className="font-bold text-slate-900">9:30 AM - 9:30 PM</span>
                </div>
              </div>
            </div>

          </div>

          {/* Form */}
          <div ref={formRef} className="lg:col-span-7">
            <div className="glass-card bg-white border border-slate-200/80 rounded-[30px] p-8 md:p-12 shadow-xl">
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 mb-6">Send An Enquiry</h2>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-8 rounded-2xl text-center shadow-sm animate-fade-in">
                  <h3 className="font-serif text-2xl font-bold mb-2 text-emerald-800">Thank you, {formData.firstName}!</h3>
                  <p className="text-slate-700">We have received your event inquiry and will contact you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-800 mb-2">First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleInputChange}
                        placeholder="Enter first name"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-600 placeholder-slate-400 transition-colors text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-800 mb-2">Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        placeholder="Enter last name"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-600 placeholder-slate-400 transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-800 mb-2">Phone / Mobile *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Enter phone number"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-600 placeholder-slate-400 transition-colors text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-800 mb-2">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter email address"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-600 placeholder-slate-400 transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-800 mb-2">Event Date</label>
                      <input
                        type="date"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-600 placeholder-slate-400 transition-colors text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-800 mb-2">Estimated Guest Count</label>
                      <select
                        name="guestCount"
                        value={formData.guestCount}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-600 transition-colors text-sm cursor-pointer"
                      >
                        <option value="50" className="bg-white text-slate-900">50 - 100 guests</option>
                        <option value="100" className="bg-white text-slate-900">100 - 200 guests</option>
                        <option value="200" className="bg-white text-slate-900">200 - 300 guests</option>
                        <option value="300" className="bg-white text-slate-900">300+ guests</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-800 mb-2">Your Message</label>
                    <textarea
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Share particulars about your event themes, styling preferences, or design branding..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-600 placeholder-slate-400 transition-colors text-sm"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-amber-500 hover:text-slate-950 text-white font-bold py-4 rounded-xl shadow-lg transition-colors duration-300 flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <span>Submit Request</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
