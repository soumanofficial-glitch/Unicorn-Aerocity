import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { Section } from './components/ui/Section';
import { Button } from './components/ui/Button';
import { LeadForm } from './components/LeadForm';
import { AIChat } from './components/AIChat';
import { InvestmentChart } from './components/InvestmentChart';
import { NovestaLogo } from './components/NovestaLogo';
import { 
  MapPin, 
  ShieldCheck, 
  TreePine, 
  TrendingUp, 
  Lock, 
  Waves, 
  Dumbbell, 
  Wifi, 
  Utensils, 
  Stethoscope,
  Phone,
  FileCheck,
  Building2,
  Plane,
  Download,
  CalendarCheck,
  Quote,
  Zap,
  Landmark,
  CreditCard
} from 'lucide-react';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToForm = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="font-sans text-gray-300 bg-brand-900 selection:bg-brand-gold selection:text-black">
      {/* Sticky Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${scrolled ? 'bg-brand-900/95 backdrop-blur-md border-brand-800 py-2' : 'bg-transparent border-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div>
            <NovestaLogo className="transform scale-75 md:scale-90 origin-left" />
          </div>
          <div className="hidden md:flex items-center gap-4">
             <span className="text-white text-sm font-medium flex items-center gap-2">
                <Phone size={16} className="text-brand-gold" /> +91 98765 43210
             </span>
             <Button onClick={scrollToForm} variant="outline" className="py-2 px-6 text-xs">
                Check Availability
             </Button>
          </div>
        </div>
      </nav>

      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Why Unicorn Aerocity */}
      <Section id="why-us" variant="darker">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Why Unicorn Aerocity?</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Secure your future in a premium township designed for rapid appreciation and modern living near Kolkata Airport.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <Plane size={32} />, title: "Airport Advantage", desc: "Unmatched connectivity for frequent flyers and logistics professionals." },
            { icon: <TrendingUp size={32} />, title: "High ROI", desc: "Land prices in this airport corridor have historically doubled every 4-5 years." },
            { icon: <ShieldCheck size={32} />, title: "100% Legal", desc: "Clear title plots with registry assurance. Zero risk, absolute peace of mind." },
            { icon: <Building2 size={32} />, title: "Premium Lifestyle", desc: "Gated community living with world-class amenities and 24x7 security." },
          ].map((item, i) => (
            <div key={i} className="bg-brand-800 p-8 rounded-xl border border-brand-700 hover:border-brand-gold transition-all duration-300 group">
              <div className="text-brand-gold mb-6 group-hover:scale-110 transition-transform">{item.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button onClick={scrollToForm} variant="primary">Download Project Brochure</Button>
        </div>
      </Section>

      {/* 3. Project Overview */}
      <Section id="overview" variant="dark">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
             <div className="absolute -inset-4 bg-brand-gold/20 rounded-2xl blur-lg"></div>
             {/* Updated Image: Referenced locally */}
             <img 
              src="./project-overview.jpg" 
              alt="Future of Living - Runway View" 
              className="relative rounded-2xl shadow-2xl border border-brand-700 w-full h-[400px] object-cover grayscale hover:grayscale-0 transition-all duration-700" 
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">The Future of Living</h2>
            <p className="text-gray-400 mb-6 leading-relaxed text-lg">
              Unicorn Aerocity is not just a plotted development; it is a vision of a future-ready township. Strategically located in Madhyamgram, this project offers the rare combination of <strong className="text-white">serene green living</strong> and <strong className="text-white">international connectivity</strong>.
            </p>
            <p className="text-gray-400 mb-8 leading-relaxed text-lg">
              Designed for the elite, NRIs, and astute investors, every square foot here speaks of exclusivity. Build your dream G+1 villa exactly how you want it, surrounded by like-minded community members.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={scrollToForm} variant="white">Schedule A Site Visit</Button>
            </div>
          </div>
        </div>
      </Section>

      {/* 4. Plot Sizes & Pricing */}
      <Section id="pricing" variant="darker">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Plot Configurations</h2>
          <p className="text-xl text-brand-gold font-semibold">₹33 Lakhs - ₹1.15 Cr*</p>
          <p className="text-gray-500 mt-2 text-sm">*Price varies based on plot size and location preference</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { size: "1000 - 1500 sq ft", target: "Starter Investment", desc: "Ideal for first-time buyers & investors.", price: "Starts @ ₹33L", highlight: false },
            { size: "2000 - 3000 sq ft", target: "Family Villa", desc: "Perfect for spacious 3-4 BHK homes.", price: "Popular Choice", highlight: true },
            { size: "4000+ sq ft", target: "Luxury Estate", desc: "For grand mansions and gardens.", price: "Premium Location", highlight: false },
          ].map((plan, i) => (
            <div key={i} className={`relative p-8 rounded-2xl border ${plan.highlight ? 'border-brand-gold bg-brand-800' : 'border-brand-800 bg-brand-900'} hover:transform hover:-translate-y-2 transition-all duration-300 flex flex-col`}>
              {plan.highlight && <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-brand-gold text-black px-4 py-1 rounded-sm text-xs font-bold uppercase tracking-wide">Best Seller</div>}
              <h3 className="text-3xl font-bold text-white mb-2">{plan.size}</h3>
              <p className="text-brand-gold font-medium mb-4">{plan.target}</p>
              <p className="text-gray-400 mb-8 flex-grow">{plan.desc}</p>
              <div className="text-2xl font-bold text-white mb-8 border-t border-brand-700 pt-6">{plan.price}</div>
              <Button variant={plan.highlight ? 'primary' : 'outline'} fullWidth onClick={scrollToForm}>
                Check Availability
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-brand-800/50 rounded-xl border border-dashed border-brand-700 text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2 text-brand-gold mb-2">
            <CreditCard size={20} />
            <span className="font-bold">Flexible Payment Plans Available</span>
          </div>
          <p className="text-gray-400 text-sm">We offer construction-linked plans and easy installment options to suit your financial planning.</p>
        </div>
      </Section>

      {/* 5. Location Advantage */}
      <Section id="location" variant="dark">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Strategic Connectivity</h2>
            <div className="mb-8">
              <span className="text-brand-gold text-lg font-bold uppercase tracking-widest mb-2 block">The Airport Advantage</span>
              <p className="text-gray-400 text-lg">
                Located minutes away from Netaji Subhas Chandra Bose International Airport, ensuring your property value soars with the region's development.
              </p>
            </div>
            
            <ul className="space-y-6">
              {[
                "10 Mins from Kolkata International Airport",
                "Direct access to NH-12 (Jessore Road)",
                "Easy reach to upcoming Metro Connections",
                "Top Tier Schools (Julian Day, DPS) nearby",
                "Shopping Malls & Multiplexes within 15 mins"
              ].map((loc, i) => (
                <li key={i} className="flex items-center gap-4 p-4 bg-brand-800 rounded-lg border border-brand-700">
                  <MapPin className="text-brand-gold shrink-0" size={20} />
                  <span className="text-white font-medium">{loc}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="order-1 md:order-2 bg-brand-800 rounded-2xl p-2 border border-brand-700">
             <div className="relative h-[500px] w-full rounded-xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
               <img src="./location-map.jpg" alt="Map Location Abstract" className="absolute inset-0 w-full h-full object-cover" />
               <div className="absolute bottom-6 left-6 right-6 bg-black/80 backdrop-blur-md p-6 rounded-xl border-l-4 border-brand-gold">
                  <h4 className="text-white font-bold text-lg">Madhyamgram, Kolkata</h4>
                  <p className="text-gray-400 text-sm">The Golden Growth Corridor of West Bengal</p>
               </div>
             </div>
          </div>
        </div>
      </Section>

      {/* 6. Amenities & Lifestyle */}
      <Section id="amenities" variant="darker">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Premium Lifestyle Features</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Experience the luxury of a resort within the comfort of your own gated community.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {[
            { icon: <Lock />, name: "Gated & Secure" },
            { icon: <Building2 />, name: "Luxury Clubhouse" },
            { icon: <Waves />, name: "Swimming Pool" },
            { icon: <Dumbbell />, name: "Modern Gym" },
            { icon: <TreePine />, name: "Landscaped Parks" },
            { icon: <Wifi />, name: "Wi-Fi Campus" },
            { icon: <Utensils />, name: "Restaurant" },
            { icon: <Zap />, name: "Underground Utilities" },
            { icon: <Stethoscope />, name: "Health Centre" },
            { icon: <ShieldCheck />, name: "24x7 CCTV" },
          ].map((am, i) => (
            <div key={i} className="flex flex-col items-center justify-center p-8 bg-brand-900 rounded-xl border border-brand-800 hover:border-brand-gold transition-all group">
              <div className="text-gray-500 group-hover:text-brand-gold transition-colors mb-4 transform group-hover:scale-110 duration-300">
                {React.cloneElement(am.icon as React.ReactElement<any>, { size: 36 })}
              </div>
              <span className="font-semibold text-center text-gray-300 group-hover:text-white">{am.name}</span>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-brand-800 rounded-2xl p-8 border border-brand-700 flex flex-col md:flex-row items-center gap-8">
          <div className="bg-green-900/30 p-4 rounded-full text-green-500 shrink-0">
            <TreePine size={48} />
          </div>
          <div>
             <h3 className="text-2xl font-bold text-white mb-2">Exclusive Feature: Organic Farming Zone</h3>
             <p className="text-gray-400">Embrace sustainability. Every plot owner gets access to the community organic farming zone to grow fresh produce.</p>
          </div>
          <div className="md:ml-auto">
            <Button onClick={scrollToForm} variant="outline">View Site Plan</Button>
          </div>
        </div>
      </Section>

      {/* 7. Investment Benefits */}
      <Section id="investment" variant="dark">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
             <span className="text-brand-gold font-bold tracking-widest uppercase mb-2 block">Investment Analysis</span>
             <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Why Investors are Choosing Aerocity</h2>
             <p className="text-gray-400 mb-8 text-lg">
               Airport-centric real estate investment is a proven wealth multiplier. With limited supply of clear-title land near Kolkata Airport, demand is skyrocketing.
             </p>
             <div className="space-y-6">
               {[
                 { title: "High Rental Yield", desc: "Huge demand from airport staff, pilots, and logistics hub employees." },
                 { title: "Scarcity Value", desc: "Very few gated communities exist this close to the airport." },
                 { title: "Asset Flexibility", desc: "Build a villa, hold as land, or rent out. You have full control." }
               ].map((item, i) => (
                 <div key={i} className="flex gap-4">
                   <div className="w-1 bg-brand-gold h-auto rounded-full"></div>
                   <div>
                     <h4 className="text-white font-bold text-lg">{item.title}</h4>
                     <p className="text-gray-500">{item.desc}</p>
                   </div>
                 </div>
               ))}
             </div>
          </div>
          <div>
            <InvestmentChart />
            <p className="text-center text-gray-500 text-xs mt-4">*Projected figures based on market trends.</p>
          </div>
        </div>
      </Section>

      {/* 8. Trust & Credibility */}
      <Section id="trust" variant="darker" className="border-y border-brand-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-12">Built on Trust. Delivered with Pride.</h2>
          <div className="grid md:grid-cols-3 gap-8">
              <div className="p-6">
                <div className="text-brand-gold mb-4 flex justify-center"><Building2 size={40} /></div>
                <h3 className="text-xl font-bold text-white mb-2">Novesta Group</h3>
                <p className="text-gray-500">A legacy of delivering premium real estate projects on time.</p>
              </div>
              <div className="p-6 border-x border-brand-800">
                <div className="text-brand-gold mb-4 flex justify-center"><FileCheck size={40} /></div>
                <h3 className="text-xl font-bold text-white mb-2">100% Clear Title</h3>
                <p className="text-gray-500">Legal due diligence completed. Immediate registry available.</p>
              </div>
              <div className="p-6">
                <div className="text-brand-gold mb-4 flex justify-center"><ShieldCheck size={40} /></div>
                <h3 className="text-xl font-bold text-white mb-2">Safe Investment</h3>
                <p className="text-gray-500">RERA compliant and bank approved for hassle-free loans.</p>
              </div>
          </div>
        </div>
      </Section>

      {/* Banking Partners - UPDATED to use local images */}
      <Section id="banking" variant="dark">
         <div className="text-center mb-10">
           <h3 className="text-2xl font-bold text-white mb-4">Approved by Leading Banks</h3>
           <p className="text-gray-400">Easy home loan processing available from top financial institutions.</p>
         </div>
         <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Using white containers for logos to ensure visibility on dark bg */}
            <div className="bg-white p-3 rounded h-16 w-32 flex items-center justify-center">
              <img src="./partner-sbi.png" alt="SBI Bank" className="max-w-full max-h-full object-contain" />
            </div>
            <div className="bg-white p-3 rounded h-16 w-32 flex items-center justify-center">
              <img src="./partner-hdfc.png" alt="HDFC Bank" className="max-w-full max-h-full object-contain" />
            </div>
            <div className="bg-white p-3 rounded h-16 w-32 flex items-center justify-center">
              <img src="./partner-icici.png" alt="ICICI Bank" className="max-w-full max-h-full object-contain" />
            </div>
            <div className="bg-white p-3 rounded h-16 w-32 flex items-center justify-center">
              <img src="./partner-axis.png" alt="Axis Bank" className="max-w-full max-h-full object-contain" />
            </div>
         </div>
      </Section>

      {/* New Testimonials Section */}
      <Section id="testimonials" variant="darker">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">What Our Clients Say</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Hear from those who have trusted Novesta Group with their dreams and investments.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Rajesh Malhotra",
              role: "Early Investor",
              image: "./testimonial-1.jpg",
              text: "Investing with Novesta Group was one of my best financial decisions. The appreciation in Madhyamgram has been phenomenal, and the legal process was completely transparent."
            },
            {
              name: "Priya & Amit Das",
              role: "Future Homeowners",
              image: "./testimonial-2.jpg",
              text: "We were looking for a secure gated community near the airport for my parents. Unicorn Aerocity ticked all the boxes—safe, green, and incredibly well-connected."
            },
            {
              name: "Sandeep Chatterjee",
              role: "NRI Investor",
              image: "./testimonial-3.jpg",
              text: "Managing property from abroad is usually a headache, but Novesta made it seamless. The location near the airport is a goldmine for future resale value."
            }
          ].map((testimonial, i) => (
            <div key={i} className="bg-brand-900 p-8 rounded-2xl border border-brand-800 relative hover:border-brand-gold transition-colors">
              <div className="absolute top-8 right-8 text-brand-gold opacity-20">
                <Quote size={48} />
              </div>
              <div className="flex items-center gap-4 mb-6">
                <img src={testimonial.image} alt={testimonial.name} className="w-16 h-16 rounded-full object-cover border-2 border-brand-gold" />
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-brand-gold text-sm">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-400 italic leading-relaxed">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 9. Strong CTA Section */}
      <Section id="action" variant="dark">
        <div className="bg-brand-gold rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('./cta-pattern.png')] opacity-10"></div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-extrabold text-black mb-6">Plots Selling Fast!</h2>
            <p className="text-black/80 text-xl mb-10 font-medium">
              Don't wait for prices to rise again. The best time to invest in airport land was yesterday. The second best time is now.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button variant="secondary" onClick={scrollToForm} className="min-w-[200px]">
                <CalendarCheck className="mr-2" size={20} /> Schedule Site Visit
              </Button>
              <Button variant="white" onClick={scrollToForm} className="min-w-[200px]">
                <Download className="mr-2" size={20} /> Download Brochure
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* 10. Final Conversion Section */}
      <Section id="final" variant="darker" className="pb-32">
        <div className="max-w-5xl mx-auto">
           <div className="grid md:grid-cols-2 bg-brand-800 rounded-3xl overflow-hidden border border-brand-700 shadow-2xl">
             <div className="p-10 md:p-14 flex flex-col justify-center">
                <h2 className="text-3xl font-bold text-white mb-4">Reserve Your Plot Today</h2>
                <p className="text-gray-400 mb-8">
                  Join the exclusive community at Unicorn Aerocity. Leave your details and our senior property consultant will guide you through the layout and pricing.
                </p>
                <div className="space-y-6">
                   <div className="flex items-center gap-4">
                     <div className="w-12 h-12 rounded-full bg-brand-900 flex items-center justify-center text-brand-gold border border-brand-700">
                       <Phone size={20} />
                     </div>
                     <div>
                       <p className="text-sm text-gray-500">Call Us Directly</p>
                       <p className="text-xl font-bold text-white">+91 98765 43210</p>
                     </div>
                   </div>
                   <div className="flex items-center gap-4">
                     <div className="w-12 h-12 rounded-full bg-brand-900 flex items-center justify-center text-brand-gold border border-brand-700">
                       <MapPin size={20} />
                     </div>
                     <div>
                       <p className="text-sm text-gray-500">Visit Experience Center</p>
                       <p className="text-white font-medium">Madhyamgram, Near Airport, Kolkata</p>
                     </div>
                   </div>
                </div>
             </div>
             {/* Modified to be a direct wrapper without extra card padding/border, as LeadForm handles it */}
             <div className="flex items-stretch bg-brand-900">
               <div className="w-full p-6 md:p-8 flex items-center">
                  <LeadForm />
               </div>
             </div>
           </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-black text-gray-500 py-16 border-t border-brand-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="mb-6">
                <NovestaLogo className="items-start" />
              </div>
              <p className="max-w-md text-gray-400 mb-6">
                A premium residential development by Novesta Group. Bringing you the perfect blend of connectivity, nature, and luxury near Kolkata Airport.
              </p>
              <div className="flex gap-4">
                {/* Social placeholders */}
                <div className="w-10 h-10 bg-brand-900 rounded-full flex items-center justify-center hover:bg-brand-gold hover:text-black transition-colors cursor-pointer">FB</div>
                <div className="w-10 h-10 bg-brand-900 rounded-full flex items-center justify-center hover:bg-brand-gold hover:text-black transition-colors cursor-pointer">IG</div>
                <div className="w-10 h-10 bg-brand-900 rounded-full flex items-center justify-center hover:bg-brand-gold hover:text-black transition-colors cursor-pointer">LI</div>
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-wider">Quick Links</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#why-us" className="hover:text-brand-gold transition-colors">Why Aerocity</a></li>
                <li><a href="#pricing" className="hover:text-brand-gold transition-colors">Plot Sizes</a></li>
                <li><a href="#location" className="hover:text-brand-gold transition-colors">Location Map</a></li>
                <li><a href="#amenities" className="hover:text-brand-gold transition-colors">Amenities</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-wider">Legal</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">RERA Disclosure</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Disclaimer</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-brand-900 pt-8 text-center text-xs text-gray-600">
            <p>© {new Date().getFullYear()} Novesta Group. All rights reserved.</p>
            <p className="mt-2 text-brand-gold/60 font-serif tracking-wider">Unicorn Aerocity Premium Residential Plots near Kolkata</p>
            <p className="mt-2">RERA Registration No: WBRERA/P/NOR/2023/000XXX (Applied/Provisional)</p>
            <p className="mt-2">Disclaimer: Images are for representation purposes only. Prices subject to change without prior notice.</p>
          </div>
        </div>
      </footer>

      <AIChat />
    </div>
  );
};

export default App;