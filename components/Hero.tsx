import React from 'react';
import { LeadForm } from './LeadForm';
import { CheckCircle, Plane, FileCheck, Building2 } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden pt-20">
      {/* Background Image - Airport/Runway Theme */}
      <div className="absolute inset-0 z-0">
        <img 
          src="./hero-bg.jpg" 
          alt="Aerocity Hero Background" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-6 text-white">
            {/* Replaced text badge with Image */}
            <div className="mb-2">
              <img 
                src="./airport-badge.png" 
                alt="Plots beside Kolkata Airport" 
                className="h-12 md:h-14 w-auto object-contain"
              />
            </div>

            <div className="space-y-2">
              <p className="text-gray-400 font-serif italic text-xl">Novesta Group Presents</p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tighter uppercase font-sans">
                Unicorn <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-200">Aerocity</span>
              </h1>
              <h2 className="text-2xl md:text-3xl text-gray-200 font-light">
                Premium Residential Plots
              </h2>
            </div>
            
            <div className="flex items-center gap-4">
               <div className="h-[2px] w-16 bg-brand-gold"></div>
               <span className="text-xl font-bold text-brand-gold">Starting at ₹33 Lakhs</span>
            </div>

            <p className="text-lg text-gray-300 max-w-xl leading-relaxed">
              Own a piece of the future in Madhyamgram's most exclusive gated community. High appreciation, clear title, and ready for your legacy.
            </p>

            <ul className="space-y-4 pt-4">
              <li className="flex items-center gap-4">
                <div className="bg-brand-gold/10 p-2 rounded-full text-brand-gold">
                  <Plane size={24} />
                </div>
                <span className="text-lg font-medium text-white">Located in the High-Growth Airport Corridor</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="bg-brand-gold/10 p-2 rounded-full text-brand-gold">
                  <FileCheck size={24} />
                </div>
                <span className="text-lg font-medium text-white">100% Clear Title & Registry Included</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="bg-brand-gold/10 p-2 rounded-full text-brand-gold">
                  <Building2 size={24} />
                </div>
                <span className="text-lg font-medium text-white">G+1 Elevation Permitted for Villas</span>
              </li>
            </ul>
          </div>

          {/* Form Content */}
          <div className="lg:ml-auto w-full max-w-md">
            {/* LeadForm now contains its own card styling */}
            <LeadForm />
          </div>
        </div>
      </div>
    </div>
  );
};