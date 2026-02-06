import React, { useState } from 'react';
import { Card, Button, Badge } from '../components/ui';
import { MOCK_CASES, RM_INFO } from '../constants';
import { ArrowUpRight, TrendingUp, Users, Clock, AlertCircle, Phone, Trophy, Gift, Crown, X, Medal, MapPin, ChevronRight, PlusCircle, Wallet, FileCheck } from 'lucide-react';

const MetricCard: React.FC<{ label: string; value: string; subValue?: string; trend?: string; icon: any; colorClass: string }> = ({ label, value, subValue, trend, icon: Icon, colorClass }) => (
  <Card noPadding className="relative overflow-hidden group hover:shadow-md transition-all duration-300">
    <div className={`absolute top-0 left-0 w-1 h-full ${colorClass}`}></div>
    <div className="p-5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</p>
          <div className="mt-1 flex items-baseline">
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{value}</h3>
            {subValue && <span className="ml-2 text-sm font-medium text-slate-400">{subValue}</span>}
          </div>
        </div>
        <div className={`p-2 rounded-lg bg-opacity-10 ${colorClass.replace('bg-', 'bg-').replace('border-', 'text-')}`}>
           <Icon className={`w-5 h-5 ${colorClass.replace('bg-', 'text-').replace('border-', 'text-')}`} />
        </div>
      </div>
      
      {trend ? (
        <div className="flex items-center text-xs">
          <span className="text-emerald-600 font-bold flex items-center bg-emerald-50 px-1.5 py-0.5 rounded mr-2">
             <ArrowUpRight className="w-3 h-3 mr-1" /> {trend}
          </span> 
          <span className="text-slate-400">vs last month</span>
        </div>
      ) : (
        <div className="h-5"></div> 
      )}
    </div>
  </Card>
);

const LEADERBOARD = [
  { rank: 1, name: "Rahul Enterprises", location: "Delhi", amount: "2.5 Cr", reward: "MacBook Pro" },
  { rank: 2, name: "FinServe Solutions", location: "Mumbai", amount: "1.8 Cr", reward: "iPad Air" },
  { rank: 3, name: "Sharma Associates", location: "Bangalore", amount: "1.2 Cr", reward: "Gold Coin" },
  { rank: 4, name: "John Doe (You)", location: "Pune", amount: "95 L", reward: "OnePlus 11", isUser: true },
  { rank: 5, name: "Apex Consultants", location: "Hyderabad", amount: "82 L", reward: "Voucher ₹10k" },
];

export const Dashboard: React.FC = () => {
  const [showBanner, setShowBanner] = useState(true);

  return (
    <div className="space-y-8">
      {/* 1. Welcome & Quick Actions Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
         <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Welcome back, John 👋</h2>
            <p className="text-slate-500 mt-1">Here's what's happening with your business today.</p>
         </div>
         <div className="flex space-x-3">
            <Button variant="secondary" icon={Wallet} onClick={() => {}} className="bg-white">Check Earnings</Button>
            <Button variant="primary" icon={PlusCircle} onClick={() => {}} className="shadow-lg shadow-indigo-200">New Loan Case</Button>
         </div>
      </div>

      {/* 2. Announcement Banner */}
      {showBanner && (
        <div className="bg-gradient-to-r from-indigo-900 to-purple-800 rounded-xl shadow-lg p-1 text-white relative animate-fadeIn">
          <div className="bg-white/5 border border-white/10 rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between backdrop-blur-sm">
            <div className="flex-1 pr-8">
              <div className="flex items-center mb-1">
                <span className="bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide mr-3">New</span>
                <h3 className="font-bold text-base">Policy Update: HDFC PL Digital Login</h3>
              </div>
              <p className="text-indigo-100 text-sm ml-0 sm:ml-[3.25rem]">Now process HDFC Personal Loans 100% digitally for salaried customers &gt;50k. No physical files.</p>
            </div>
            <button 
              onClick={() => setShowBanner(false)}
              className="absolute top-3 right-3 text-indigo-300 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="mt-4 sm:mt-0">
               <Button size="sm" className="bg-white text-indigo-900 hover:bg-indigo-50 border-none">Read Policy</Button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Key Metrics Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard 
          label="Total Cases" 
          value="124" 
          trend="12%" 
          icon={Users} 
          colorClass="bg-indigo-600"
        />
        <MetricCard 
          label="Disbursed Volume" 
          value="₹ 4.2 Cr" 
          trend="8.1%" 
          icon={TrendingUp} 
          colorClass="bg-emerald-500"
        />
        <MetricCard 
          label="Potential Earnings" 
          value="₹ 85k" 
          subValue="Pending"
          icon={Wallet} 
          colorClass="bg-amber-500"
        />
        <MetricCard 
          label="Critical Actions" 
          value="3" 
          subValue="Cases"
          icon={AlertCircle} 
          colorClass="bg-rose-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 4. Main Content: Recent Activity */}
        <div className="lg:col-span-2 space-y-8">
           {/* Gamification Banner */}
           <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 relative overflow-hidden">
              <div className="absolute -right-6 -top-6 text-slate-50 opacity-50 transform rotate-12">
                  <Crown className="w-48 h-48" />
              </div>
              <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between">
                  <div className="flex items-center mb-4 sm:mb-0">
                     <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-300 to-amber-500 p-1 mr-4 shadow-lg">
                        <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                           <Trophy className="w-8 h-8 text-amber-500" />
                        </div>
                     </div>
                     <div>
                        <h3 className="text-lg font-bold text-slate-900">Gold Tier Partner</h3>
                        <p className="text-sm text-slate-500">You are ranked <span className="font-bold text-slate-900">#4</span> this month!</p>
                     </div>
                  </div>
                  <div className="text-right w-full sm:w-auto">
                      <div className="flex items-center justify-between sm:justify-end mb-1 text-xs font-semibold text-slate-600">
                          <span>42.5L Achieved</span>
                          <span className="ml-4">Goal: 50L</span>
                      </div>
                      <div className="w-full sm:w-48 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-yellow-400 to-amber-600 w-[85%] rounded-full shadow-[0_0_10px_rgba(245,158,11,0.5)]"></div>
                      </div>
                      <p className="text-xs text-amber-600 mt-2 font-medium flex items-center justify-end">
                         <Gift className="w-3 h-3 mr-1" /> Next Reward: Goa Trip
                      </p>
                  </div>
              </div>
           </div>

           <Card className="h-full" noPadding>
             <div className="flex items-center justify-between p-5 border-b border-slate-100">
               <h3 className="font-bold text-slate-900 flex items-center">
                 <FileCheck className="w-5 h-5 mr-2 text-indigo-600" /> Recent Cases
               </h3>
               <Button variant="ghost" size="sm" className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50">View All <ChevronRight className="w-4 h-4 ml-1"/></Button>
             </div>
             <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-100">
                  <thead className="bg-slate-50/50">
                    <tr>
                      <th className="px-5 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Customer</th>
                      <th className="px-5 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Product</th>
                      <th className="px-5 py-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Amount</th>
                      <th className="px-5 py-3 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-100">
                    {MOCK_CASES.slice(0, 5).map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50/80 transition-colors cursor-pointer group">
                        <td className="px-5 py-4 whitespace-nowrap">
                          <div className="flex flex-col">
                             <span className="text-sm font-bold text-slate-700 group-hover:text-indigo-700 transition-colors">{c.customerName}</span>
                             <span className="text-xs text-slate-400">{c.date}</span>
                          </div>
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-500">{c.product}</td>
                        <td className="px-5 py-4 whitespace-nowrap text-sm font-mono font-medium text-slate-700 text-right">₹ {(c.amount/100000).toFixed(2)} L</td>
                        <td className="px-5 py-4 whitespace-nowrap text-center"><Badge status={c.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
           </Card>
        </div>

        {/* 5. Sidebar: Leaderboard & RM */}
        <div className="lg:col-span-1 space-y-8">
           {/* Top Partners Widget */}
           <Card className="overflow-hidden" noPadding>
              <div className="p-4 bg-gradient-to-r from-slate-900 to-slate-800 flex justify-between items-center text-white">
                 <h3 className="text-sm font-bold flex items-center uppercase tracking-wide">
                   <Trophy className="w-4 h-4 text-yellow-400 mr-2" /> Top Partners
                 </h3>
                 <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded text-white">Live</span>
              </div>
              <div className="divide-y divide-slate-100">
                {LEADERBOARD.map((p, idx) => (
                  <div 
                    key={p.rank} 
                    className={`p-3 flex items-center justify-between ${p.isUser ? 'bg-indigo-50/50 box-border border-l-4 border-indigo-600' : 'hover:bg-slate-50'}`}
                  >
                    <div className="flex items-center">
                       <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mr-3 ${
                           idx === 0 ? 'bg-yellow-100 text-yellow-700' : 
                           idx === 1 ? 'bg-slate-200 text-slate-700' : 
                           idx === 2 ? 'bg-orange-100 text-orange-800' : 'bg-slate-50 text-slate-500'
                       }`}>
                           {p.rank}
                       </div>
                       <div>
                          <p className={`text-sm font-bold ${p.isUser ? 'text-indigo-900' : 'text-slate-700'}`}>
                            {p.name}
                          </p>
                          <p className="text-[10px] text-slate-400 flex items-center">
                             <MapPin className="w-3 h-3 mr-1" /> {p.location}
                          </p>
                       </div>
                    </div>
                    <div className="text-right">
                       <p className="text-sm font-bold text-emerald-600">{p.amount}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
                 <button className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">View Full Leaderboard</button>
              </div>
           </Card>

           {/* Relationship Manager Card */}
           <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-4 -translate-y-4">
                <Phone className="w-24 h-24" />
             </div>
             
             <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-200 mb-4">Your Relationship Manager</h3>
             
             <div className="flex items-center mb-6 relative z-10">
                <div className="w-14 h-14 rounded-full bg-white p-1 mr-4">
                   <div className="w-full h-full rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-lg">
                      {RM_INFO.name.split(' ').map(n => n[0]).join('')}
                   </div>
                </div>
                <div>
                   <h4 className="text-lg font-bold">{RM_INFO.name}</h4>
                   <p className="text-xs text-indigo-200">{RM_INFO.designation}</p>
                   <div className="flex items-center mt-1">
                      <span className="w-2 h-2 bg-emerald-400 rounded-full mr-1.5 animate-pulse"></span>
                      <span className="text-xs text-emerald-300 font-medium">Online Now</span>
                   </div>
                </div>
             </div>
             
             <div className="grid grid-cols-2 gap-3 relative z-10">
                <button onClick={() => window.open(`tel:${RM_INFO.phone}`)} className="flex items-center justify-center px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-lg text-xs font-semibold transition-colors border border-white/10">
                  <Phone className="w-3.5 h-3.5 mr-2" /> Call Now
                </button>
                <button className="flex items-center justify-center px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-xs font-semibold transition-colors shadow-md">
                   WhatsApp
                </button>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};