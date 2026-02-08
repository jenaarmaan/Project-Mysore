import React from 'react';
import { Store, Package, Users, BarChart3, Star, Leaf, Plus } from 'lucide-react';

const VendorDashboard = () => {
    return (
        <div className="min-h-screen bg-slate-50 pb-24 font-sans px-6 pt-12">
            <div className="flex justify-between items-start mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">Kaveri Silk</h1>
                    <div className="flex items-center mt-1">
                        <span className="text-[10px] font-black text-nature-700 bg-nature-100 px-2 py-0.5 rounded-full uppercase flex items-center">
                            <Leaf className="w-3 h-3 mr-1" /> Platinum Vendor
                        </span>
                    </div>
                </div>
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center">
                    <Store className="text-nature-600 w-6 h-6" />
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100">
                    <Users className="text-accent-sky w-6 h-6 mb-2" />
                    <h3 className="text-2xl font-bold text-slate-800">142</h3>
                    <p className="text-slate-400 text-[10px] font-bold uppercase">Visitors Today</p>
                </div>
                <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100">
                    <Star className="text-accent-gold w-6 h-6 mb-2" />
                    <h3 className="text-2xl font-bold text-slate-800">4.9</h3>
                    <p className="text-slate-400 text-[10px] font-bold uppercase">Avg Rating</p>
                </div>
            </div>

            {/* Sustainability Metrics */}
            <section className="mb-10">
                <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2 text-nature-600" /> Sustainability Performance
                </h2>
                <div className="nature-gradient p-6 rounded-[2.5rem] text-white shadow-xl shadow-nature-100">
                    <div className="flex justify-between items-end mb-4">
                        <div>
                            <p className="text-nature-100 text-[10px] font-bold uppercase tracking-widest">Global Score</p>
                            <h3 className="text-3xl font-black">94%</h3>
                        </div>
                        <div className="text-right">
                            <p className="text-nature-100 text-[10px] font-bold uppercase tracking-widest">Regional Rank</p>
                            <h3 className="text-xl font-bold">#3 in Mysore</h3>
                        </div>
                    </div>
                    <div className="w-full bg-white/20 h-2 rounded-full mb-3">
                        <div className="bg-white h-full" style={{ width: '94%' }}></div>
                    </div>
                    <p className="text-[10px] text-nature-100 opacity-80 italic">Top 1% of vendors promoting plastic-free packaging.</p>
                </div>
            </section>

            {/* Product Management */}
            <section>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-bold text-slate-800 flex items-center">
                        <Package className="w-5 h-5 mr-2 text-nature-600" /> My Digital Store
                    </h2>
                    <button className="bg-nature-600 p-2 rounded-xl text-white">
                        <Plus className="w-4 h-4" />
                    </button>
                </div>

                <div className="space-y-4">
                    {[
                        { name: 'Pure Mysore Silk Saree', stock: 12, price: '₹8,500' },
                        { name: 'Sandalwood Ganesha', stock: 5, price: '₹4,200' }
                    ].map((item, i) => (
                        <div key={i} className="bg-white p-4 rounded-[2rem] border border-slate-100 shadow-sm flex items-center justify-between">
                            <div className="flex items-center">
                                <div className="w-12 h-12 bg-slate-100 rounded-xl mr-4"></div>
                                <div>
                                    <h4 className="font-bold text-slate-800 text-sm">{item.name}</h4>
                                    <p className="text-[10px] text-slate-400 font-medium">Stock: {item.stock} | {item.price}</p>
                                </div>
                            </div>
                            <button className="text-[10px] font-bold text-nature-600 uppercase">Edit</button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Bottom Nav */}
            <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-slate-100 px-8 py-4 flex justify-around items-center shadow-2xl z-50">
                <button className="text-nature-600 flex flex-col items-center">
                    <BarChart3 className="w-6 h-6" />
                    <span className="text-[10px] mt-1 font-bold">Analytics</span>
                </button>
                <button className="text-slate-300 flex flex-col items-center">
                    <Package className="w-6 h-6" />
                    <span className="text-[10px] mt-1 font-bold">Store</span>
                </button>
                <button className="text-slate-300 flex flex-col items-center">
                    <Users className="w-6 h-6" />
                    <span className="text-[10px] mt-1 font-bold">Community</span>
                </button>
            </nav>
        </div>
    );
};

export default VendorDashboard;
