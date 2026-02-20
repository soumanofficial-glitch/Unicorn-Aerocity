import React, { useState } from 'react';
import { MapPin, ChevronDown, Check } from 'lucide-react';

export const LeadForm: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [selectedPlan, setSelectedPlan] = useState('1000');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  if (status === 'success') {
    return (
      <div className="bg-[#121212] p-8 rounded-xl border border-green-500/30 text-center shadow-2xl h-full flex flex-col justify-center items-center">
        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mb-4">
          <Check className="text-[#00ff9d]" size={32} />
        </div>
        <h3 className="text-white font-bold text-2xl mb-2">Request Confirmed!</h3>
        <p className="text-gray-400 mb-6">Our team will reach out shortly to confirm your visit schedule.</p>
        <button 
          onClick={() => setStatus('idle')}
          className="bg-[#00ff9d] text-black font-bold py-3 px-8 rounded-lg uppercase tracking-wider hover:bg-[#00e68e] transition-colors"
        >
          Book Another
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#121212] p-6 sm:p-8 rounded-2xl w-full shadow-2xl border border-gray-800 relative z-20">
      <div className="flex flex-col items-center mb-6 text-center">
        <div className="flex items-center gap-2 mb-2 justify-center">
           <div className="text-red-600 drop-shadow-md">
             <MapPin size={28} fill="#dc2626" className="text-red-600" />
           </div>
           <h3 className="text-2xl font-black text-white uppercase tracking-tighter leading-none">Book a Free Site Visit</h3>
        </div>
        <p className="text-gray-400 text-xs sm:text-sm font-medium">
          Our team will reach out shortly to confirm your visit schedule (India Standard Time).
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input 
            type="text" 
            placeholder="Your Name" 
            required
            className="w-full bg-[#1e1e1e] text-white border border-transparent focus:border-gray-600 rounded-lg px-4 py-3.5 outline-none placeholder-gray-500 transition-all font-medium focus:ring-1 focus:ring-gray-700"
          />
        </div>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium z-10 border-r border-gray-700 pr-3">+91</span>
          <input 
            type="tel" 
            placeholder="Phone Number" 
            required
            pattern="[0-9]{10}"
            title="Please enter a valid 10-digit phone number"
            className="w-full bg-[#1e1e1e] text-white border border-transparent focus:border-gray-600 rounded-lg pl-16 pr-4 py-3.5 outline-none placeholder-gray-500 transition-all font-medium focus:ring-1 focus:ring-gray-700"
          />
        </div>
        <div>
          <input 
            type="email" 
            placeholder="Email Address" 
            className="w-full bg-[#1e1e1e] text-white border border-transparent focus:border-gray-600 rounded-lg px-4 py-3.5 outline-none placeholder-gray-500 transition-all font-medium focus:ring-1 focus:ring-gray-700"
          />
        </div>
        
        {/* Fake Dropdown */}
        <div className="relative group">
          <div className="w-full bg-[#1e1e1e] text-white rounded-lg px-4 py-3.5 flex justify-between items-center cursor-default border border-transparent group-hover:border-gray-700 transition-all">
            <span className="font-medium">Unicorn Aerocity</span>
            <ChevronDown size={18} className="text-gray-400" />
          </div>
        </div>

        {/* Requirements Box */}
        <div className="bg-[#1e1e1e] rounded-xl p-5 border border-gray-800">
           <h4 className="text-[#00ff9d] font-bold text-sm mb-4 uppercase tracking-wider">Your Requirement</h4>
           <div className="space-y-4">
              {[
                { id: '1000', label: '1000 sqft', price: '₹33 Lakhs*' },
                { id: '2000', label: '2000 sqft', price: '₹61 Lakhs*' },
                { id: '4000', label: '4000 sqft', price: '₹1.15 Cr*' },
              ].map((plan, index) => (
                <div key={plan.id}>
                  <label className="flex items-center justify-between cursor-pointer group">
                     <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${selectedPlan === plan.id ? 'border-white bg-white' : 'border-gray-500 bg-transparent'}`}>
                           {selectedPlan === plan.id && <div className="w-2.5 h-2.5 rounded-full bg-black"></div>}
                        </div>
                        <input 
                          type="radio" 
                          name="plan" 
                          value={plan.id} 
                          className="hidden" 
                          checked={selectedPlan === plan.id} 
                          onChange={(e) => setSelectedPlan(e.target.value)} 
                        />
                        <span className={`font-medium transition-colors ${selectedPlan === plan.id ? 'text-white' : 'text-gray-300 group-hover:text-white'}`}>{plan.label}</span>
                     </div>
                     <span className="text-[#00ff9d] font-bold text-sm">{plan.price}</span>
                  </label>
                  {index < 2 && <div className="h-[1px] bg-gray-800 w-full mt-3"></div>}
                </div>
              ))}
           </div>
        </div>

        {/* Recaptcha Mock */}
        <div className="bg-[#f9f9f9] rounded-sm p-3 flex items-center justify-between border border-gray-300 max-w-[280px] h-[74px] shadow-inner mx-auto sm:mx-0">
           <div className="flex items-center gap-3">
             <div className="w-6 h-6 border-2 border-[#c1c1c1] rounded-sm bg-white hover:border-gray-400 cursor-pointer"></div>
             <span className="text-sm font-medium text-gray-700 mt-1">I'm not a robot</span>
           </div>
           <div className="flex flex-col items-center justify-center pt-1">
              <img src="./recaptcha.png" className="w-8 h-8 opacity-80" alt="reCAPTCHA logo" />
              <span className="text-[10px] text-gray-500 leading-none mt-1">reCAPTCHA</span>
              <div className="text-[8px] text-gray-400 leading-tight mt-0.5 text-center">
                <a href="#" className="hover:underline text-gray-500">Privacy</a> - <a href="#" className="hover:underline text-gray-500">Terms</a>
              </div>
           </div>
        </div>

        <button 
          type="submit" 
          disabled={status === 'submitting'}
          className="w-full bg-[#00ff9d] hover:bg-[#00e68e] text-black font-extrabold py-4 rounded-lg uppercase tracking-wider transition-all transform hover:-translate-y-1 shadow-lg shadow-green-900/20 disabled:opacity-70 disabled:cursor-not-allowed text-lg"
        >
           {status === 'submitting' ? 'Processing...' : 'Submit Request'}
        </button>
      </form>
    </div>
  );
};