import React, { useState } from 'react';
import { Sparkles, Calendar, Clock, MapPin, Bus, Car, ChevronRight, CheckCircle2 } from 'lucide-react';

const ItineraryPlanner = () => {
    const [isGenerated, setIsGenerated] = useState(false);

    const mockItinerary = [
        {
            id: 1,
            title: "Mysore Palace Heritage Walk",
            time: "09:00 AM",
            mode: "EV Auto",
            carbon: "0.2 kg",
            isEco: true
        },
        {
            id: 2,
            title: "Mysore Silk Weaving Center",
            time: "11:30 AM",
            mode: "Walk",
            carbon: "0 kg",
            isEco: true
        },
        {
            id: 3,
            title: "Local Organic Lunch @ Mysore Roots",
            time: "01:30 PM",
            mode: "Public Bus",
            carbon: "0.5 kg",
            isEco: true
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 pb-24 font-sans">
            {!isGenerated ? (
                <div className="px-6 pt-12 animate-fade-in">
                    <h1 className="text-3xl font-bold text-slate-800 mb-2">Plan Your AI Trip</h1>
                    <p className="text-slate-500 mb-10">Optimizing for experience and sustainability.</p>

                    <div className="space-y-6">
                        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4">Interests</label>
                            <div className="flex flex-wrap gap-2">
                                {['Heritage', 'Nature', 'Artisans', 'Food', 'Spirituality'].map(tag => (
                                    <button key={tag} className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 text-sm font-medium hover:bg-nature-100 hover:text-nature-700 transition-colors">
                                        {tag}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4">Pace</label>
                            <div className="flex gap-4">
                                <button className="flex-1 py-3 rounded-xl bg-nature-600 text-white font-bold">Relaxed</button>
                                <button className="flex-1 py-3 rounded-xl bg-slate-100 text-slate-600 font-bold">Active</button>
                            </div>
                        </div>

                        <button
                            onClick={() => setIsGenerated(true)}
                            className="w-full nature-gradient py-5 rounded-2xl text-white font-bold text-lg shadow-xl shadow-nature-200 flex items-center justify-center"
                        >
                            <Sparkles className="w-5 h-5 mr-2" />
                            Generate Eco-Itinerary
                        </button>
                    </div>
                </div>
            ) : (
                <div className="px-6 pt-12 animate-slide-up">
                    <div className="flex justify-between items-center mb-8">
                        <h1 className="text-3xl font-bold text-slate-800">Your Day in Mysore</h1>
                        <div className="bg-nature-100 px-3 py-1 rounded-full text-nature-700 text-[10px] font-black uppercase flex items-center">
                            <CheckCircle2 className="w-3 h-3 mr-1" /> Eco Optimized
                        </div>
                    </div>

                    <div className="space-y-4 relative">
                        <div className="absolute left-[23px] top-6 bottom-6 w-0.5 bg-nature-100"></div>

                        {mockItinerary.map((item) => (
                            <div key={item.id} className="relative pl-12">
                                <div className="absolute left-0 top-1 w-12 h-12 bg-white rounded-full border-2 border-nature-500 flex items-center justify-center z-10 shadow-sm">
                                    {item.mode === 'EV Auto' ? <Car className="text-nature-600 w-5 h-5" /> :
                                        item.mode === 'Walk' ? <MapPin className="text-nature-600 w-5 h-5" /> :
                                            <Bus className="text-nature-600 w-5 h-5" />}
                                </div>

                                <div className="bg-white p-5 rounded-[2rem] shadow-sm border border-slate-100 card-hover">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-xs font-bold text-nature-600">{item.time}</span>
                                        <span className="text-[10px] font-bold text-slate-400 flex items-center uppercase">
                                            <Leaf className="w-3 h-3 mr-1 text-nature-300" /> {item.carbon} CO2
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-800">{item.title}</h3>
                                    <p className="text-slate-400 text-xs mt-1">Recommended via {item.mode}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button
                        className="w-full bg-slate-900 mt-10 py-5 rounded-2xl text-white font-bold shadow-xl flex items-center justify-center"
                    >
                        Start Trip Navigation
                        <ChevronRight className="w-5 h-5 ml-2" />
                    </button>
                </div>
            )}
        </div>
    );
};

export default ItineraryPlanner;
