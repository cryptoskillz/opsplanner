import React, { useState, useEffect } from 'react';
import { Play, CheckCircle2, RotateCcw } from 'lucide-react';

const ScenarioRunner = ({ scenarioTitle, description, stepsConfig }) => {
    const [currentStepIndex, setCurrentStepIndex] = useState(-1);
    const [stepsStatus, setStepsStatus] = useState(
        stepsConfig.map(() => 'pending')
    );
    const [logs, setLogs] = useState({});
    const [isRunning, setIsRunning] = useState(false);
    const [isCompleted, setIsCompleted] = useState(false);

    const startScenario = () => {
        setIsRunning(true);
        setCurrentStepIndex(0);
        setStepsStatus(stepsConfig.map(() => 'pending'));
        setLogs({});
        setIsCompleted(false);
    };

    const resetScenario = () => {
        setIsRunning(false);
        setCurrentStepIndex(-1);
        setStepsStatus(stepsConfig.map(() => 'pending'));
        setLogs({});
        setIsCompleted(false);
    };

    useEffect(() => {
        if (!isRunning || currentStepIndex >= stepsConfig.length) {
            if (isRunning && currentStepIndex >= stepsConfig.length) {
                setIsCompleted(true);
                setIsRunning(false);
            }
            return;
        }

        const currentStep = stepsConfig[currentStepIndex];

        // Set current step to running
        setStepsStatus(prev => {
            const newStatus = [...prev];
            newStatus[currentStepIndex] = 'running';
            return newStatus;
        });

        // Simulate processing time
        const timer = setTimeout(() => {
            // Update log
            setLogs(prev => ({
                ...prev,
                [currentStepIndex]: `Completed: ${currentStep.successMessage || 'Operation successful'}`
            }));

            // Set current step to completed
            setStepsStatus(prev => {
                const newStatus = [...prev];
                newStatus[currentStepIndex] = 'completed';
                return newStatus;
            });

            // Move to next step
            setCurrentStepIndex(prev => prev + 1);

        }, currentStep.duration || 1500);

        return () => clearTimeout(timer);
    }, [currentStepIndex, isRunning, stepsConfig]);

    const progress = Math.max(0, (stepsStatus.filter(s => s === 'completed').length / stepsConfig.length) * 100);

    return (
        <div className="w-full px-6">
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-800">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500 mb-2">
                        {scenarioTitle}
                    </h1>
                    <p className="text-gray-400">{description}</p>
                </div>
                <div className="flex gap-4">
                    {!isRunning && !isCompleted && (
                        <button
                            onClick={startScenario}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg font-bold shadow-lg shadow-blue-600/20 transition-all hover:scale-105"
                        >
                            <Play size={20} fill="currentColor" />
                            Start Simulation
                        </button>
                    )}
                    {isRunning && (
                        <div className="bg-gray-800 px-6 py-3 rounded-lg border border-gray-700 flex items-center gap-3">
                            <span className="animate-pulse w-2 h-2 rounded-full bg-green-500"></span>
                            <span className="text-gray-300 font-mono text-sm">Running Tests...</span>
                        </div>
                    )}
                    {isCompleted && (
                        <button
                            onClick={resetScenario}
                            className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-bold border border-gray-700 transition-all"
                        >
                            <RotateCcw size={18} />
                            Reset
                        </button>
                    )}
                </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-gray-800 rounded-full mb-12 overflow-hidden">
                <div
                    className="h-full bg-gradient-to-r from-blue-500 to-green-400 transition-all duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>

            <div className="list-container relative pl-8 border-l border-gray-800 ml-6 space-y-8">
                {stepsConfig.map((step, index) => (
                    <div key={index} className="relative pl-8">
                        {/* Connection Line Indicator */}
                        <div className={`absolute -left-[41px] top-6 w-5 h-5 rounded-full border-4 transition-all duration-500 z-10
                            ${stepsStatus[index] === 'completed' ? 'border-green-500 bg-gray-900' :
                                stepsStatus[index] === 'running' ? 'border-blue-500 bg-gray-900 animate-pulse' :
                                    'border-gray-700 bg-gray-900'}`}>
                        </div>

                        <div className={`transition-all duration-500 ${stepsStatus[index] === 'pending' ? 'opacity-40 grayscale' :
                            stepsStatus[index] === 'running' ? 'opacity-100 scale-[1.02]' :
                                'opacity-100'
                            }`}>
                            <div className={`bg-gray-900/50 rounded-xl border p-6 backdrop-blur-sm transition-all duration-300
                                ${stepsStatus[index] === 'running' ? 'border-blue-500/50 shadow-lg shadow-blue-500/10' :
                                    stepsStatus[index] === 'completed' ? 'border-green-500/30' :
                                        'border-gray-800'}`}>

                                <div className="flex justify-between items-start mb-2">
                                    <h3 className={`font-bold text-lg ${stepsStatus[index] === 'completed' ? 'text-green-400' : 'text-white'
                                        }`}>
                                        {step.title}
                                    </h3>
                                    {stepsStatus[index] === 'completed' && <CheckCircle2 size={20} className="text-green-500" />}
                                    {stepsStatus[index] === 'running' && <span className="text-blue-400 text-xs font-mono animate-pulse">EXECUTING</span>}
                                </div>

                                <p className="text-gray-400 text-sm mb-4">{step.description}</p>

                                {(logs[index] || stepsStatus[index] === 'running') && (
                                    <div className="font-mono text-xs bg-black/40 p-3 rounded border border-gray-800/50 text-gray-300">
                                        <span className="text-green-500 mr-2">$</span>
                                        {stepsStatus[index] === 'running' ? (
                                            <span className="typing-effect">Executing {step.action}...</span>
                                        ) : (
                                            logs[index]
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {isCompleted && (
                <div className="mt-12 p-8 bg-green-500/10 border border-green-500/20 rounded-2xl text-center animate-fade-in">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 mb-4">
                        <CheckCircle2 size={32} className="text-green-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">Scenario Validation Passed</h2>
                    <p className="text-gray-400">All systems responded correctly. Data integrity verified across Unleashed, Shopify, and Xero.</p>
                </div>
            )}
        </div>
    );
};

export default ScenarioRunner;
