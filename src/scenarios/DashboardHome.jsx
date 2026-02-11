import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Boxes, FileText, Database, AlertTriangle, RefreshCcw, ArrowRight, Activity, Server, Clock } from 'lucide-react';

const DashboardHome = () => {
    const navigate = useNavigate();

    const scenarios = [
        {
            id: 'A', name: 'Inbound Logistics', path: '/scenario-a', icon: Boxes,
            description: 'PO → 3PL Receive → Stock', status: 'Healthy', lastRun: '12m ago'
        },
        {
            id: 'B', name: 'Perfect Sale', path: '/scenario-b', icon: FileText,
            description: 'Order → Fulfillment → Invoice', status: 'Healthy', lastRun: '2m ago'
        },
        {
            id: 'C', name: 'SKU Lifecycle', path: '/scenario-c', icon: Database,
            description: 'Form → Approval → Listing', status: 'Healthy', lastRun: '1h ago'
        },
        {
            id: 'D', name: 'Failure Recovery', path: '/scenario-d', icon: AlertTriangle,
            description: 'System Out-of-Stock resilience', status: 'Warning', lastRun: '4h ago'
        },
        {
            id: 'E', name: 'Returns & Credits', path: '/scenario-e', icon: RefreshCcw,
            description: 'RTS → Quarantine Logic', status: 'Healthy', lastRun: 'Yesterday'
        },
    ];

    const stats = [
        { label: 'Total Tests Run', value: '1,284', icon: Activity, color: 'text-blue-500' },
        { label: 'Sandbox Active', value: 'Yes', icon: Server, color: 'text-green-500' },
        { label: 'Avg. Latency', value: '84ms', icon: Clock, color: 'text-purple-500' },
    ];

    return (
        <div className="w-full px-6 pb-12">
            <header className="mb-8">
                <h1 className="text-4xl font-bold text-white mb-2">Operational Overview</h1>
                <p className="text-gray-400 text-lg">Real-time monitoring of the Mirror Ops test suite.</p>
            </header>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {stats.map((stat, i) => (
                    <div key={i} className="glass-panel p-6 rounded-xl flex items-center gap-6 hover:translate-y-[-2px] transition-transform cursor-default">
                        <div className={`p-4 rounded-full bg-gray-800 ${stat.color} bg-opacity-20`}>
                            <stat.icon size={28} className={stat.color} />
                        </div>
                        <div>
                            <div className="text-gray-400 text-sm font-medium">{stat.label}</div>
                            <div className="text-3xl font-bold text-white">{stat.value}</div>
                        </div>
                    </div>
                ))}
            </div>

            <h2 className="text-2xl font-bold text-white mb-6">Test Scenarios</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                {scenarios.map((scenario) => (
                    <div
                        key={scenario.id}
                        onClick={() => navigate(scenario.path)}
                        className="group bg-neutral-900 border border-neutral-800 rounded-xl p-6 hover:border-blue-500/50 hover:bg-neutral-800 transition-all duration-300 cursor-pointer relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <scenario.icon size={100} />
                        </div>

                        <div className="flex justify-between items-start mb-4 relative z-10">
                            <div className={`p-3 rounded-lg bg-gray-800 group-hover:bg-blue-600/20 group-hover:text-blue-400 transition-colors`}>
                                <scenario.icon size={24} />
                            </div>
                            <div className={`px-2 py-1 rounded text-xs font-mono border ${scenario.status === 'Healthy'
                                ? 'bg-green-500/10 text-green-400 border-green-500/20'
                                : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                                }`}>
                                {scenario.status}
                            </div>
                        </div>

                        <div className="relative z-10">
                            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                                {scenario.name}
                            </h3>
                            <p className="text-gray-400 text-sm mb-6 h-10 w-4/5 line-clamp-2">
                                {scenario.description}
                            </p>

                            <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                                <span className="text-xs text-gray-500 font-mono">Last run: {scenario.lastRun}</span>
                                <span className="flex items-center gap-1 text-sm text-blue-500 font-medium opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
                                    Run Test <ArrowRight size={16} />
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DashboardHome;
