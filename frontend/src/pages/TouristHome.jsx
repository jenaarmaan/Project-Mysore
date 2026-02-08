import React, { useState, useEffect } from 'react';
import { Leaf, MapPin, Compass, Briefcase, TrendingUp, Search } from 'lucide-react';
import axios from 'axios';

const TouristHome = () => {
    const [attractions, setAttractions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // In a real app, this would point to the FastAPI backend
        // For now, we mock the API response based on seed_data
        const mockAttractions = [
            { id: 'mys-001', name: 'Mysore Palace', category: 'Heritage', sustainability_score: 0.85, estimated_crowd: 'High' },
            { id: 'mys-003', name: 'Mysore Zoo', category: 'Wildlife', sustainability_score: 0.90, estimated_crowd: 'High' },
            { id: 'mys-002', name: 'Chamundi Hills', category: 'Nature', sustainability_score: 0.70, estimated_crowd: 'Very High' }
        ];
        setAttractions(mockAttractions);
        setLoading(false);
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 pb-20 font-sans">
            {/* Header Section */}
            <header className="nature-gradient text-white px-6 pt-12 pb-24 rounded-b-[3rem] shadow-xl">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-slate-200 text-sm font-medium tracking-wider uppercase">Welcome to Mysore</h2>
                        <h1 className="text-3xl font-bold mt-1">Namaste, Explorer</h1>
                    </div>
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30">
                        <Leaf className="text-white w-6 h-6" />
                    </div>
                </div>

                {/* Search Bar */}
                <div className="glass flex items-center px-4 py-3 rounded-2xl shadow-lg">
                    <Search className="text-nature-700 w-5 h-5 mr-3" />
                    <input
                        type="text"
                        placeholder="Search sustainable experiences..."
                        className="bg-transparent border-none outline-none text-nature-900 placeholder-nature-700/60 w-full"
                    />
                </div>
            </header>

            {/* Sustainable Score Card */}
            <div className="px-6 -mt-12">
                <div className="bg-white rounded-3xl p-6 shadow-xl border border-nature-100 flex items-center justify-between animate-slide-up">
                    <div className="flex items-center">
                        <div className="bg-nature-100 p-3 rounded-2xl mr-4">
                            <TrendingUp className="text-nature-600 w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-slate-500 text-xs font-semibold uppercase">Eco Impact</p>
                            <h3 className="text-xl font-bold text-slate-800">880 Points</h3>
                        </div>
                    </div>
                    <button className="bg-nature-600 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-nature-200">
                        Redeem
                    </button>
                </div>
            </div>

            {/* Quick Actions */}
            <section className="px-6 mt-10">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-slate-800">Quick Actions</h2>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-5 rounded-[2rem] shadow-md card-hover border border-slate-100 flex flex-col items-center text-center">
                        <div className="bg-accent-sky/10 p-4 rounded-2xl mb-3">
                            <Compass className="text-accent-sky w-7 h-7" />
                        </div>
                        <span className="font-bold text-slate-700 text-sm">Plan AI Trip</span>
                    </div>
                    <div className="bg-white p-5 rounded-[2rem] shadow-md card-hover border border-slate-100 flex flex-col items-center text-center">
                        <div className="bg-nature-100 p-4 rounded-2xl mb-3">
                            <MapPin className="text-nature-600 w-7 h-7" />
                        </div>
                        <span className="font-bold text-slate-700 text-sm">Nearby Eco-Spots</span>
                    </div>
                </div>
            </section>

            {/* Featured Attractions */}
            <section className="px-6 mt-10">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-slate-800">Featured Sustainable Spots</h2>
                    <button className="text-nature-600 text-sm font-bold">See All</button>
                </div>

                <div className="space-y-4">
                    {attractions.map(attr => (
                        <div key={attr.id} className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-100 flex p-4 card-hover animate-fade-in">
                            <div className="w-24 h-24 bg-slate-200 rounded-2xl mr-4 flex-shrink-0 relative overflow-hidden">
                                <div className="absolute inset-0 bg-nature-900/10 flex items-center justify-center">
                                    <Leaf className="text-nature-600 w-8 h-8 opacity-20" />
                                </div>
                            </div>
                            <div className="flex-1 flex flex-col justify-between">
                                <div>
                                    <div className="flex justify-between items-start">
                                        <span className="text-[10px] font-bold text-nature-600 bg-nature-50 px-2 py-1 rounded-full uppercase tracking-tighter">
                                            {attr.category}
                                        </span>
                                        <div className="flex items-center text-amber-500">
                                            <span className="text-xs font-bold mr-1">{attr.sustainability_score * 10}</span>
                                            <Leaf className="w-3 h-3 fill-current" />
                                        </div>
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-800 mt-1">{attr.name}</h3>
                                </div>
                                <div className="flex items-center text-slate-400 text-xs">
                                    <TrendingUp className="w-3 h-3 mr-1" />
                                    <span>Crowd: {attr.estimated_crowd}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Bottom Nav */}
            <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 px-8 py-4 flex justify-between items-center shadow-2xl z-50">
                <button className="text-nature-600 flex flex-col items-center">
                    <Compass className="w-6 h-6" />
                    <span className="text-[10px] mt-1 font-bold">Explore</span>
                </button>
                <button className="text-slate-400 flex flex-col items-center">
                    <MapPin className="w-6 h-6" />
                    <span className="text-[10px] mt-1 font-bold">Guides</span>
                </button>
                <button className="bg-nature-600 text-white p-3 rounded-2xl -mt-10 shadow-lg shadow-nature-200">
                    <Leaf className="w-6 h-6" />
                </button>
                <button className="text-slate-400 flex flex-col items-center">
                    <Briefcase className="w-6 h-6" />
                    <span className="text-[10px] mt-1 font-bold">Market</span>
                </button>
                <button className="text-slate-400 flex flex-col items-center">
                    <TrendingUp className="w-6 h-6" />
                    <span className="text-[10px] mt-1 font-bold">Impact</span>
                </button>
            </nav>
        </div>
    );
};

export default TouristHome;
