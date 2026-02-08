import React from 'react';
import { Leaf, Recycle, Heart, CreditCard, ChevronRight } from 'lucide-react';

const SustainabilityDashboard = () => {
    const metrics = {
        carbonSaved: 125.4, // kg CO2
        wasteReduced: 45.0, // kg
        localRevenue: 50000, // INR
        impactScore: 92
    };

    return (
        <div className="min-h-screen bg-slate-50 pb-24 font-sans px-6 pt-12">
            <h1 className="text-3xl font-bold text-slate-800 mb-2">My Impact</h1>
            <p className="text-slate-500 mb-8">Every choice you make helps Mysore thrive.</p>

            {/* Hero Metric */}
            <div className="nature-gradient rounded-[2.5rem] p-8 text-white shadow-xl mb-10 overflow-hidden relative">
                <div className="absolute -right-10 -bottom-10 opacity-10">
                    <Leaf className="w-64 h-64" />
                </div>
                <p className="text-nature-100 text-sm font-bold uppercase tracking-widest mb-2">Carbon Neutral Progress</p>
                <div className="flex items-baseline mb-4">
                    <h2 className="text-6xl font-black">{metrics.impactScore}</h2>
                    <span className="text-2xl font-bold ml-2 text-nature-200">/ 100</span>
                </div>
                <div className="w-full bg-white/20 h-3 rounded-full overflow-hidden">
                    <div className="bg-white h-full" style={{ width: `${metrics.impactScore}%` }}></div>
                </div>
                <p className="mt-4 text-xs font-medium text-nature-100 italic">"You've saved enough carbon to power 3 local street lamps for a month!"</p>
            </div>

            {/* Grid Metrics */}
            <div className="grid grid-cols-1 gap-6">
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between">
                    <div className="flex items-center">
                        <div className="bg-nature-100 p-4 rounded-2xl mr-4 text-nature-600">
                            <Leaf className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-slate-400 text-xs font-bold uppercase">CO2 Offset</p>
                            <h3 className="text-xl font-bold text-slate-800">{metrics.carbonSaved} kg</h3>
                        </div>
                    </div>
                    <ChevronRight className="text-slate-300 w-5 h-5" />
                </div>

                <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between">
                    <div className="flex items-center">
                        <div className="bg-accent-sky/10 p-4 rounded-2xl mr-4 text-accent-sky">
                            <Recycle className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-slate-400 text-xs font-bold uppercase">Waste Reduced</p>
                            <h3 className="text-xl font-bold text-slate-800">{metrics.wasteReduced} kg</h3>
                        </div>
                    </div>
                    <ChevronRight className="text-slate-300 w-5 h-5" />
                </div>

                <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between">
                    <div className="flex items-center">
                        <div className="bg-accent-gold/10 p-4 rounded-2xl mr-4 text-accent-gold">
                            <Heart className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-slate-400 text-xs font-bold uppercase">Local Impact</p>
                            <h3 className="text-xl font-bold text-slate-800">₹{metrics.localRevenue.toLocaleString()}</h3>
                        </div>
                    </div>
                    <ChevronRight className="text-slate-300 w-5 h-5" />
                </div>
            </div>

            {/* Sustainability Badges */}
            <div className="mt-12">
                <h2 className="text-xl font-bold text-slate-800 mb-6">Badges Earned</h2>
                <div className="flex space-x-4">
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-nature-400 to-nature-600 rounded-full flex items-center justify-center text-white shadow-lg border-2 border-white">
                            <Leaf className="w-8 h-8" />
                        </div>
                        <span className="text-[10px] font-bold mt-2 text-slate-600">Eco Pioneer</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white shadow-lg border-2 border-white">
                            <Heart className="w-8 h-8" />
                        </div>
                        <span className="text-[10px] font-bold mt-2 text-slate-600">Local Hero</span>
                    </div>
                    <div className="flex flex-col items-center opacity-40">
                        <div className="w-16 h-16 bg-slate-300 rounded-full flex items-center justify-center text-slate-100 border-2 border-white">
                            <CreditCard className="w-8 h-8" />
                        </div>
                        <span className="text-[10px] font-bold mt-2 text-slate-400">Zero Waste</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SustainabilityDashboard;
