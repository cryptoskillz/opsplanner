import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Boxes, FileText, Settings, Activity, AlertTriangle, RefreshCcw, Truck, Database } from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { name: 'Dashboard', path: '/', icon: Home },
        { name: 'Inbound Logistics', path: '/scenario-a', icon: Boxes }, // Scenario A
        { name: 'Perfect Sale', path: '/scenario-b', icon: FileText }, // Scenario B
        { name: 'SKU Lifecycle', path: '/scenario-c', icon: Database }, // Scenario C
        { name: 'Failure Recovery', path: '/scenario-d', icon: AlertTriangle }, // Scenario D
        { name: 'Returns & Credits', path: '/scenario-e', icon: RefreshCcw }, // Scenario E
        { name: 'Infrastructure', path: '/status', icon: Activity },
    ];

    return (
        <aside className="fixed top-0 left-0 w-72 h-screen bg-neutral-900 border-r border-neutral-800 flex flex-col p-6 z-50">
            <div className="flex items-center gap-3 mb-10 text-white font-bold text-xl tracking-tight">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
                    <Activity size={24} className="text-white" />
                </div>
                <span>Mirror Ops</span>
            </div>

            <nav className="flex-1 flex flex-col gap-2">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">Test Scenarios</div>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 
                            ${isActive
                                ? 'bg-blue-600/10 text-blue-400 border border-blue-600/20 shadow-sm shadow-blue-500/10'
                                : 'text-gray-400 hover:bg-neutral-800 hover:text-white'}`
                        }
                    >
                        <item.icon size={18} />
                        {item.name}
                    </NavLink>
                ))}
            </nav>

            <div className="mt-auto border-t border-neutral-800 pt-6">
                <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-neutral-800/50 border border-neutral-700/50">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <div>
                        <div className="text-xs font-medium text-gray-300">System Status</div>
                        <div className="text-[10px] text-gray-500">All Sandbox APIs Online</div>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
