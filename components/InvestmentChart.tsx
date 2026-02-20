import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { year: '2020', price: 2200 },
  { year: '2021', price: 2450 },
  { year: '2022', price: 2800 },
  { year: '2023', price: 3300 },
  { year: '2024', price: 3850 },
  { year: '2025', price: 4500 },
];

export const InvestmentChart: React.FC = () => {
  return (
    <div className="bg-brand-800 p-8 rounded-xl shadow-xl border border-brand-700">
      <h3 className="text-2xl font-bold mb-2 text-white">Price Trend (per sq ft)</h3>
      <p className="text-sm text-gray-400 mb-8">Historical data and projected growth in Madhyamgram Airport Corridor</p>
      
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="year" stroke="#94a3b8" fontSize={12} tickMargin={10} />
            <YAxis stroke="#94a3b8" fontSize={12} unit="₹" tickMargin={10} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#0f172a', 
                borderRadius: '8px', 
                border: '1px solid #d97706',
                color: '#fff' 
              }}
              itemStyle={{ color: '#d97706' }}
            />
            <Line 
              type="monotone" 
              dataKey="price" 
              stroke="#d97706" 
              strokeWidth={4} 
              dot={{ fill: '#d97706', strokeWidth: 0, r: 6 }} 
              activeDot={{ r: 8, fill: '#fff' }} 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};