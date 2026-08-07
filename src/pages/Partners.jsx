import React, { useEffect, useRef, useState } from "react";
import { Handshake, Star, CheckCircle, X, ArrowRight, ShieldCheck, Sparkles, Building, Calendar, Users, FileText, Send } from "lucide-react";
import gsap from "gsap";
import confetti from "canvas-confetti";
import FloatingLeaves from "../components/FloatingLeaves";

export default function Partners() {
  const pageRef = useRef(null);
  const [activePartnerIdx, setActivePartnerIdx] = useState(null);
  const [activeTab, setActiveTab] = useState("benefits"); // benefits, styling, logistics

  // Form State
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    partnerType: "Wedding Planner",
    eventFrequency: "5-15 events/year",
    message: ""
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const partners = [
    {
      name: "JW Marriott Bangalore",
      type: "Luxury Hotel Venue",
      location: "Vittal Mallya Road, Bangalore",
      summary: "Strategic coordination for multi-day premium welcome drink counters during high-society gala events.",
      story: "For JW Marriott banquets, Aura-coca has designed a customized modular bamboo tiki stall that blends with their poolside brunch aesthetic. We manage high-throughput distribution serving up to 600 guests within short welcome windows.",
      setup: "Double Bamboo Tiki Bar Counter",
      metricScore: "98% Guest Rating",
      volume: "8,500+ Coconuts Served",
      highlight: "Seamless integration with 5-star kitchen hygiene audits.",
      quote: "Aura-coca's setup is always the star welcome drink. Clean, precise laser branding, and highly professional staff."
    },
    {
      name: "The Leela Palace Bangalore",
      type: "Palatial Event Venue",
      location: "Old Airport Road, Bangalore",
      summary: "Royal wedding welcoming stations matching grand Indo-Saracenic architectural backdrops.",
      story: "Operating in the grand corridors of The Leela Palace, our customizers align engraving initials directly with the couple's wedding invitations and monogram designs. We complement their floral layouts with custom rose-gold stands.",
      setup: "Regal Gold Trim Display & Easel",
      metricScore: "99% Quality Score",
      volume: "12,000+ Coconuts Served",
      highlight: "Ornate floral draping aligned to wedding theme colorways.",
      quote: "They coordinate perfectly with our flower vendor. It feels like a natural extension of our luxury wedding planning."
    },
    {
      name: "Taj West End",
      type: "Heritage Wedding Venue",
      location: "Race Course Road, Bangalore",
      summary: "Eco-friendly, rustic welcome tables suited for historic garden banquets and lawns.",
      story: "Set against the 150-year-old heritage trees of Taj West End, Aura-coca runs fully sustainable, zero-plastic drink stations. Coconuts are served chilled on natural wooden tables with bio-compostable straws and coconut leaf screens.",
      setup: "Minimalist Rustic Wood Cart",
      metricScore: "100% Green Rating",
      volume: "6,000+ Coconuts Served",
      highlight: "Zero waste policy: All shells bagged and recycled.",
      quote: "Our clients love the sustainability commitment. The rustic carts are a perfect fit for our forest lawns."
    },
    {
      name: "Shangri-La Hotel",
      type: "Corporate Retreat Location",
      location: "Palace Road, Bangalore",
      summary: "Brand logo embossing and high-speed serving during corporate leadership summits.",
      story: "Serving tech giants and leadership retreats at Shangri-La, Aura-coca laser-etches complex company logos with vector-level detail. Coconuts serve as refreshing, healthy brain food welcoming executive members.",
      setup: "Sleek Teakwood Corporate Bar",
      metricScore: "97% Client Score",
      volume: "4,200+ Corporate Drinks",
      highlight: "Fast-pass queue layout serving 200 delegates per 15 minutes.",
      quote: "Excellent branding precision. Our corporate clients were amazed to see their logos etched cleanly on fresh fruit."
    },
    {
      name: "3Production Weddings",
      type: "Bespoke Event Planners",
      location: "Pan-India Planners",
      summary: "Close co-creative styling projects for destination and theme-focused luxury weddings.",
      story: "Working with the designers at 3Production, we brainstorm unique cart placements, signboards, and couple hashtag fonts weeks in advance. We provide digital proof sheets of the monogram before laser engraving.",
      setup: "Flexible custom styling",
      metricScore: "99% Coordinator Score",
      volume: "25+ Joint Weddings",
      highlight: "Digital monogram previews and font matches.",
      quote: "Having a partner that provides digital previews and respects typography is a dream. Highly recommended!"
    },
    {
      name: "Adora Resorts & Planners",
      type: "Outdoor Destination Venue",
      location: "Bangalore Outskirts",
      summary: "Warm, tropical refreshments setups at sprawling farmhouses and pool parties.",
      story: "For hot afternoon pool party events, Aura-coca establishes high-speed chilled dispensers. Coconuts are pre-cooled and stamped with quirky captions like 'Stay Wild' or tropical leaf icons for fun photo props.",
      setup: "Chilled Coconut Ice-Island Bar",
      metricScore: "96% Engagement Score",
      volume: "5,000+ Summer Drinks",
      highlight: "Double-ice chilled staging. Stamped caption series.",
      quote: "The guests loved taking pictures with the stamped quotes. It set the perfect tone for our pool parties."
    }
  ];

  const metrics = [
    { value: "15+", label: "Luxury Venues Served" },
    { value: "50+", label: "Planner Associations" },
    { value: "100%", label: "Plastic-Free Setup" },
    { value: "4.9★", label: "Partner Review Score" }
  ];

  // GSAP Entrance Animations
  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(".animate-header-tag", 
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
    );
    tl.fromTo(".animate-header-title",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power4.out" },
      "-=0.4"
    );
    tl.fromTo(".animate-header-desc",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
      "-=0.5"
    );
    tl.fromTo(".animate-metric-card",
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "back.out(1.4)" },
      "-=0.4"
    );
    tl.fromTo(".animate-partner-card",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out" },
      "-=0.3"
    );
  }, []);

  // GSAP tab switch animation
  useEffect(() => {
    gsap.fromTo(".tab-content",
      { opacity: 0, x: -10 },
      { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }
    );
  }, [activeTab]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const tempErrors = {};
    if (!formData.companyName.trim()) tempErrors.companyName = "Company name is required";
    if (!formData.contactName.trim()) tempErrors.contactName = "Contact name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email";
    }
    if (!formData.phone.trim()) tempErrors.phone = "Phone number is required";

    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      return;
    }

    setIsSubmitted(true);
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#059669", "#D97706", "#10B981"]
    });

    setTimeout(() => {
      setFormData({
        companyName: "",
        contactName: "",
        email: "",
        phone: "",
        partnerType: "Wedding Planner",
        eventFrequency: "5-15 events/year",
        message: ""
      });
      setIsSubmitted(false);
    }, 6000);
  };

  return (
    <div ref={pageRef} className="relative min-h-screen bg-[#FAFAF9] text-slate-900 pt-32 pb-24 px-6 md:px-12 overflow-hidden">
      <FloatingLeaves />

      {/* Ambient background glows */}
      <div className="glow-blob w-[450px] h-[450px] bg-emerald-500/10 top-10 left-[-10%]"></div>
      <div className="glow-blob w-[500px] h-[500px] bg-amber-500/10 bottom-20 right-[-10%]"></div>
      <div className="glow-blob w-[300px] h-[300px] bg-emerald-500/5 top-[50%] left-[20%]"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <span className="animate-header-tag opacity-0 bg-emerald-50 text-emerald-800 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase inline-block border border-emerald-200 mb-6 shadow-sm">
            B2B & Event Planner Portal
          </span>
          <h1 className="animate-header-title opacity-0 font-serif text-5xl md:text-7xl font-bold text-slate-900 mb-8 leading-[1.1] tracking-tight">
            Collaborating with Bangalore's <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-amber-600 to-emerald-600">Premier Venues</span>
          </h1>
          <p className="animate-header-desc opacity-0 text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto mb-16 font-medium">
            We collaborate with Bangalore's leading wedding planners, boutique agencies, and 5-star venue directors to curate signature welcome drink installations.
          </p>

          {/* Metrics bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {metrics.map((m, idx) => (
              <div 
                key={idx} 
                className="animate-metric-card opacity-0 bg-white border border-slate-200 rounded-2xl py-6 px-4 text-center shadow-md"
              >
                <h3 className="font-serif text-3xl md:text-4xl font-extrabold text-amber-600 mb-1.5">{m.value}</h3>
                <p className="text-[11px] uppercase tracking-widest text-slate-500 font-bold">{m.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Partners Showcase Section */}
        <div className="mb-32">
          <div className="flex items-center justify-between mb-10">
            <div>
              <span className="text-xs uppercase tracking-widest text-amber-600 font-bold">Featured Networks</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-slate-900 mt-2">Preferred Partners</h2>
            </div>
            <p className="text-sm text-slate-500 hidden md:block max-w-xs text-right font-medium">
              Click on any venue or planner card to explore a collaborative case study.
            </p>
          </div>

          {/* Grid of Elite Partners */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partners.map((partner, idx) => (
              <div
                key={idx}
                onClick={() => setActivePartnerIdx(idx)}
                className="animate-partner-card opacity-0 cursor-pointer group"
              >
                <div className="glass-card bg-white border border-slate-200/80 hover:border-emerald-500 rounded-[1.8rem] p-8 flex flex-col justify-between min-h-[240px] shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                        {partner.type}
                      </span>
                      <Building className="w-4 h-4 text-slate-400 group-hover:text-amber-600 transition-colors duration-300" />
                    </div>
                    
                    <h3 className="font-serif text-2xl font-bold text-slate-900 mb-3 group-hover:text-emerald-700 transition-colors duration-300">
                      {partner.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-semibold mb-3">{partner.location}</p>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6 line-clamp-2 font-normal">
                      {partner.summary}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-amber-600 font-bold uppercase tracking-wider pt-4 border-t border-slate-100">
                    <span>Explore Case Study</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Partner Benefits Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-32 bg-white border border-slate-200/80 rounded-[3rem] p-8 md:p-16 shadow-xl relative">
          
          {/* Benefits Info Selector */}
          <div className="lg:col-span-5">
            <span className="bg-amber-100 text-amber-800 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase inline-block border border-amber-200 mb-6 shadow-sm">
              Partner Perks
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Why Organizers <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-amber-600 to-emerald-600">Trust Aura Coco</span>
            </h2>
            <p className="text-slate-600 leading-relaxed mb-10 font-medium">
              We provide streamlined operations, creative templates, and special margins to planners who regularly integrate Aura Coco welcome stands.
            </p>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => setActiveTab("benefits")}
                className={`w-full text-left px-6 py-4 rounded-2xl flex items-center justify-between cursor-pointer transition-all duration-300 ${
                  activeTab === "benefits"
                    ? "bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/20"
                    : "bg-slate-50 border border-slate-200 hover:border-emerald-500 text-slate-700"
                }`}
              >
                <span className="text-xs uppercase tracking-wider font-bold">Priority Booking & Margin Tier</span>
                <CheckCircle className={`w-4 h-4 ${activeTab === "benefits" ? "text-white" : "text-emerald-600"}`} />
              </button>

              <button
                onClick={() => setActiveTab("styling")}
                className={`w-full text-left px-6 py-4 rounded-2xl flex items-center justify-between cursor-pointer transition-all duration-300 ${
                  activeTab === "styling"
                    ? "bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/20"
                    : "bg-slate-50 border border-slate-200 hover:border-emerald-500 text-slate-700"
                }`}
              >
                <span className="text-xs uppercase tracking-wider font-bold">Bespoke Styling Alignments</span>
                <CheckCircle className={`w-4 h-4 ${activeTab === "styling" ? "text-white" : "text-emerald-600"}`} />
              </button>

              <button
                onClick={() => setActiveTab("logistics")}
                className={`w-full text-left px-6 py-4 rounded-2xl flex items-center justify-between cursor-pointer transition-all duration-300 ${
                  activeTab === "logistics"
                    ? "bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/20"
                    : "bg-slate-50 border border-slate-200 hover:border-emerald-500 text-slate-700"
                }`}
              >
                <span className="text-xs uppercase tracking-wider font-bold">Operations & Shell Disposal</span>
                <CheckCircle className={`w-4 h-4 ${activeTab === "logistics" ? "text-white" : "text-emerald-600"}`} />
              </button>
            </div>
          </div>

          {/* Benefits Content Display */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 border border-slate-200 rounded-[2rem] p-8 md:p-12 min-h-[380px] flex flex-col justify-between tab-content shadow-sm">
              
              {activeTab === "benefits" && (
                <div>
                  <div className="bg-emerald-100 text-emerald-800 w-12 h-12 rounded-xl flex items-center justify-center mb-6 border border-emerald-200">
                    <Star className="w-6 h-6 fill-amber-500 text-amber-500" />
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                    Preferred Pricing Rates & Dates
                  </h3>
                  <p className="text-slate-700 leading-relaxed mb-6 text-sm md:text-base font-medium">
                    Event Planners receive dedicated B2B seasonal pricing cards and commissions. Additionally, we safeguard priority scheduling blocks for verified recurring planners during busy auspicious wedding seasons in India (Nov - Feb).
                  </p>
                  <ul className="space-y-3.5 text-xs text-slate-700 font-bold uppercase tracking-wider">
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-600" /> Guaranteed date holds</li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-600" /> Volume commissions on bulk orders</li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-600" /> Multi-day destination package splits</li>
                  </ul>
                </div>
              )}

              {activeTab === "styling" && (
                <div>
                  <div className="bg-amber-100 text-amber-800 w-12 h-12 rounded-xl flex items-center justify-center mb-6 border border-amber-200">
                    <Sparkles className="w-6 h-6 text-amber-600" />
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                    Thematic & Monogram Coordinates
                  </h3>
                  <p className="text-slate-700 leading-relaxed mb-6 text-sm md:text-base font-medium">
                    We coordinate aesthetic styling with decor vendor leads. From supplying digital mockups of custom couple monograms to draping wood carts in matching pastel floral coordinates or custom foliage, we guarantee visual harmony.
                  </p>
                  <ul className="space-y-3.5 text-xs text-slate-700 font-bold uppercase tracking-wider">
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-600" /> Shared PNG/SVG monogram templates</li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-600" /> Customized wood signs & easel titles</li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-600" /> Theme floral coordinates on counter bases</li>
                  </ul>
                </div>
              )}

              {activeTab === "logistics" && (
                <div>
                  <div className="bg-emerald-100 text-emerald-800 w-12 h-12 rounded-xl flex items-center justify-center mb-6 border border-emerald-200">
                    <ShieldCheck className="w-6 h-6 text-emerald-700" />
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                    5-Star Hospitality Compliance
                  </h3>
                  <p className="text-slate-700 leading-relaxed mb-6 text-sm md:text-base font-medium">
                    Our trained service team operates in premium hotel environments with a focus on hygiene and punctuality. We handle shell packing in secure heavy-duty garbage bags at the counter base, fulfilling 5-star venue housekeeping codes.
                  </p>
                  <ul className="space-y-3.5 text-xs text-slate-700 font-bold uppercase tracking-wider">
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-600" /> Uniformed host staff with service gloves</li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-600" /> Heavy-duty garbage bagging inclusion</li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-600" /> Adherence to strict banquet time restrictions</li>
                  </ul>
                </div>
              )}

              <div className="pt-6 border-t border-slate-200 flex justify-end">
                <a
                  href="#enquiry-form"
                  className="text-xs font-bold text-amber-600 uppercase tracking-widest flex items-center gap-1.5 hover:text-emerald-700 transition-colors"
                >
                  Partner With Us Now <ArrowRight className="w-4 h-4" />
                </a>
              </div>

            </div>
          </div>
        </div>

        {/* Partnership Inquiry Portal Form */}
        <div id="enquiry-form" className="glass-card bg-white border border-slate-200/80 rounded-[36px] p-8 md:p-14 shadow-xl max-w-4xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12">
            <Handshake className="w-12 h-12 text-amber-600 mx-auto mb-4" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-slate-900 mb-3">Partner With Aura Coco</h2>
            <p className="text-slate-600 text-sm font-medium">Join our B2B network of event planners, luxury caterers, and 5-star venue directors in Bangalore.</p>
          </div>

          {isSubmitted ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-8 rounded-2xl text-center shadow-sm">
              <h3 className="font-serif text-2xl font-bold mb-2 text-emerald-800">Partnership Request Received!</h3>
              <p className="text-slate-700 text-sm">Thank you, {formData.contactName}. Our partner director will contact you within 12 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Company / Agency Name *</label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    className={`w-full bg-slate-50 border rounded-2xl py-3.5 px-5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-600 transition-colors ${
                      errors.companyName ? "border-red-500" : "border-slate-300"
                    }`}
                    placeholder="e.g. Royal Weddings & Events"
                  />
                  {errors.companyName && <p className="text-red-500 text-xs mt-1 font-medium">{errors.companyName}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Contact Person Name *</label>
                  <input
                    type="text"
                    name="contactName"
                    value={formData.contactName}
                    onChange={handleInputChange}
                    className={`w-full bg-slate-50 border rounded-2xl py-3.5 px-5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-600 transition-colors ${
                      errors.contactName ? "border-red-500" : "border-slate-300"
                    }`}
                    placeholder="e.g. Ananya Sharma"
                  />
                  {errors.contactName && <p className="text-red-500 text-xs mt-1 font-medium">{errors.contactName}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full bg-slate-50 border rounded-2xl py-3.5 px-5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-600 transition-colors ${
                      errors.email ? "border-red-500" : "border-slate-300"
                    }`}
                    placeholder="e.g. info@agency.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`w-full bg-slate-50 border rounded-2xl py-3.5 px-5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-600 transition-colors ${
                      errors.phone ? "border-red-500" : "border-slate-300"
                    }`}
                    placeholder="e.g. +91 98765 43210"
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1 font-medium">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Partner Category</label>
                  <select
                    name="partnerType"
                    value={formData.partnerType}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-300 rounded-2xl py-3.5 px-5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-600 transition-colors cursor-pointer"
                  >
                    <option value="Wedding Planner">Wedding Planner / Event Director</option>
                    <option value="Hotel Manager">Hotel Banquets Manager</option>
                    <option value="Caterer">Luxury Caterer</option>
                    <option value="Corporate Marketer">Corporate Marketing Agent</option>
                    <option value="Other">Other / Individual Planner</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Estimated Event Volume</label>
                  <select
                    name="eventFrequency"
                    value={formData.eventFrequency}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-300 rounded-2xl py-3.5 px-5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-600 transition-colors cursor-pointer"
                  >
                    <option value="Less than 5 events/year">Less than 5 premium events/year</option>
                    <option value="5-15 events/year">5 to 15 premium events/year</option>
                    <option value="15+ events/year">15+ premium events/year</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Collaborative Notes / Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="4"
                  className="w-full bg-slate-50 border border-slate-300 rounded-2xl py-3.5 px-5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-600 transition-colors resize-none"
                  placeholder="Specify typical event venues, decor styles, or details you wish to discuss..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-amber-500 hover:text-slate-950 text-white font-bold py-4 rounded-2xl transition-all duration-500 flex items-center justify-center gap-2 tracking-wide uppercase text-xs cursor-pointer shadow-lg shadow-emerald-600/20"
              >
                Submit Partnership Request <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

      </div>

      {/* Partner Detail Modal */}
      {activePartnerIdx !== null && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-6 animate-fade-in">
          <div className="bg-white border border-slate-200 rounded-[36px] max-w-2xl w-full p-8 md:p-12 relative shadow-2xl">
            <button
              onClick={() => setActivePartnerIdx(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-block mb-3">
              {partners[activePartnerIdx].type}
            </span>
            <h3 className="font-serif text-3xl font-bold text-slate-900 mb-2">{partners[activePartnerIdx].name}</h3>
            <p className="text-xs text-slate-500 font-semibold mb-6">{partners[activePartnerIdx].location}</p>
            
            <p className="text-slate-700 leading-relaxed text-sm mb-6 font-medium">{partners[activePartnerIdx].story}</p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Volume Delivered</span>
                <span className="font-serif text-lg font-bold text-emerald-700">{partners[activePartnerIdx].volume}</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Quality Benchmark</span>
                <span className="font-serif text-lg font-bold text-amber-600">{partners[activePartnerIdx].metricScore}</span>
              </div>
            </div>

            <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 italic text-slate-800 text-xs leading-relaxed">
              "{partners[activePartnerIdx].quote}"
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
