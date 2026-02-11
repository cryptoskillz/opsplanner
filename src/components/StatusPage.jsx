import React from 'react';
import { CheckCircle2, Cloud, Server, AlertTriangle } from 'lucide-react';

const StatusPage = () => {
    const services = [
        { name: 'Shopify API (Sandbox)', status: 'Operational', latency: '45ms' },
        { name: 'Unleashed Sandbox', status: 'Operational', latency: '120ms' },
        { name: 'Internal Sync Tool', status: 'Operational', latency: '15ms' },
        { name: 'Fulfillment App', status: 'Operational', latency: '22ms' },
        { name: 'Xero Connection', status: 'Partially Degraded', latency: '450ms' },
        { name: '3PL Simulator', status: 'Operational', latency: '12ms' },
        { name: 'Evri Label API', status: 'Operational', latency: '98ms' },
    ];

    return (
        <div className="w-full px-6 py-12">
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500 mb-8">System Status</h1>

            <div className="space-y-4">
                {services.map((service, index) => (
                    <div key={index} className="flex items-center justify-between p-6 bg-gray-900 border border-gray-800 rounded-xl hover:border-blue-500/30 transition-all">
                        <div className="flex items-center gap-4">
                            <div className={`p-3 rounded-full ${service.status === 'Operational' ? 'bg-green-500/20 text-green-500'
                                : 'bg-yellow-500/20 text-yellow-500'
                                }`}>
                                <Server size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-white">{service.name}</h3>
                                <div className="text-sm text-gray-500 font-mono">
                                    Latency: <span className="text-gray-300">{service.latency}</span>
                                </div>
                            </div>
                        </div>

                        <div className={`px-3 py-1 rounded-full text-xs font-bold border ${service.status === 'Operational' ? 'bg-green-500/10 text-green-400 border-green-500/20'
                            : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                            }`}>
                            {service.status}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StatusPage;
