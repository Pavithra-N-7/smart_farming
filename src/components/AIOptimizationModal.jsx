import React, { useState, useEffect } from 'react';
import { X, Lightbulb, TrendingUp, Sparkles, Leaf, DollarSign, Shield, ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
    getFertilizerAlternatives,
    getAlternativeCropVarieties,
    getAlternativeCrops,
    calculateOptimizationSavings,
    getProfitImprovementTips,
    getRiskMitigationStrategies
} from '../utils/optimizationLogic';

export default function AIOptimizationModal({ isOpen, onClose, crop, landSize, farmingType, financials, season, state, soilType }) {
    const { t } = useTranslation();
    const [activeTab, setActiveTab] = useState('fertilizer');
    const [fertilizerAlts, setFertilizerAlts] = useState([]);
    const [cropVarieties, setCropVarieties] = useState([]);
    const [alternativeCrops, setAlternativeCrops] = useState([]);
    const [profitTips, setProfitTips] = useState([]);
    const [riskStrategies, setRiskStrategies] = useState([]);
    const [selectedOptimization, setSelectedOptimization] = useState(null);
    const [savingsCalculation, setSavingsCalculation] = useState(null);

    useEffect(() => {
        if (crop && isOpen && financials) {
            setFertilizerAlts(getFertilizerAlternatives(crop, farmingType, financials.costs));
            setCropVarieties(getAlternativeCropVarieties(crop, season, state));
            setAlternativeCrops(getAlternativeCrops(crop, season, state, soilType));
            setProfitTips(getProfitImprovementTips(crop, financials, farmingType));
            setRiskStrategies(getRiskMitigationStrategies(crop, financials));
        }
    }, [crop, isOpen, financials, farmingType, season, state, soilType]);

    const handleOptimizationSelect = (optimization) => {
        setSelectedOptimization(optimization);
        const savings = calculateOptimizationSavings(financials, optimization);
        setSavingsCalculation(savings);
    };

    if (!isOpen || !crop || !financials) return null;

    const tabs = [
        { id: 'fertilizer', label: 'Fertilizer Optimization', icon: Leaf },
        { id: 'varieties', label: 'Better Varieties', icon: Sparkles },
        { id: 'alternatives', label: 'Alternative Crops', icon: TrendingUp },
        { id: 'tips', label: 'Profit Tips', icon: Lightbulb },
        { id: 'risk', label: 'Risk Management', icon: Shield }
    ];

    return (
        <div className="fixed inset-0 z-[60] overflow-y-auto" aria-labelledby="optimization-modal" role="dialog" aria-modal="true">
            <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                <div className="fixed inset-0 bg-gray-900 bg-opacity-80 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                <div className="relative inline-block align-bottom bg-white rounded-3xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-5xl sm:w-full border border-purple-100">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 px-6 py-6 sm:px-8 flex justify-between items-center text-white">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-white bg-opacity-20 rounded-2xl animate-pulse">
                                <Sparkles className="h-8 w-8 text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black tracking-tight flex items-center gap-2">
                                    AI Profit Optimizer
                                    <span className="text-xs bg-yellow-400 text-purple-900 px-2 py-1 rounded-full font-bold">BETA</span>
                                </h3>
                                <p className="text-purple-50 text-sm font-medium opacity-90">
                                    Personalized recommendations for {t('crops.' + crop.name.toLowerCase(), { defaultValue: crop.name })}
                                </p>
                            </div>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-all">
                            <X className="h-6 w-6" />
                        </button>
                    </div>

                    {/* Tabs */}
                    <div className="bg-gray-50 border-b border-gray-200 px-6 sm:px-8">
                        <div className="flex overflow-x-auto gap-2 py-4 scrollbar-hide">
                            {tabs.map(tab => {
                                const Icon = tab.icon;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm whitespace-nowrap transition-all ${activeTab === tab.id
                                                ? 'bg-purple-600 text-white shadow-lg'
                                                : 'bg-white text-gray-600 hover:bg-gray-100'
                                            }`}
                                    >
                                        <Icon className="h-4 w-4" />
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Content */}
                    <div className="bg-white px-6 py-8 sm:px-8 max-h-[60vh] overflow-y-auto">
                        {/* Fertilizer Optimization Tab */}
                        {activeTab === 'fertilizer' && (
                            <div className="space-y-6">
                                <div className="flex items-start gap-3 bg-purple-50 border border-purple-200 rounded-2xl p-4">
                                    <Lightbulb className="h-6 w-6 text-purple-600 flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-purple-900 mb-1">Smart Fertilizer Recommendations</h4>
                                        <p className="text-sm text-purple-700">
                                            Optimize your fertilizer usage to reduce costs and improve yields. Click on any option to see potential savings.
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {fertilizerAlts.map((alt, index) => (
                                        <div
                                            key={index}
                                            onClick={() => handleOptimizationSelect(alt)}
                                            className={`border-2 rounded-2xl p-6 cursor-pointer transition-all hover:shadow-xl ${selectedOptimization === alt
                                                    ? 'border-purple-500 bg-purple-50'
                                                    : 'border-gray-200 hover:border-purple-300'
                                                }`}
                                        >
                                            <div className="flex items-start justify-between mb-4">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-3xl">{alt.icon}</span>
                                                    <h5 className="font-black text-gray-900">{alt.type}</h5>
                                                </div>
                                                {selectedOptimization === alt && (
                                                    <CheckCircle2 className="h-6 w-6 text-purple-600" />
                                                )}
                                            </div>
                                            <p className="text-sm text-gray-600 mb-4">{alt.description}</p>
                                            <div className="space-y-2 text-sm">
                                                <div className="flex justify-between">
                                                    <span className="text-gray-500">Cost Change:</span>
                                                    <span className={`font-bold ${alt.costChange < 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                        {alt.costChange > 0 ? '+' : ''}{alt.costChange}%
                                                    </span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-gray-500">Yield Impact:</span>
                                                    <span className={`font-bold ${alt.yieldChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                        {alt.yieldChange > 0 ? '+' : ''}{alt.yieldChange}%
                                                    </span>
                                                </div>
                                                {alt.priceBonus > 0 && (
                                                    <div className="flex justify-between">
                                                        <span className="text-gray-500">Price Premium:</span>
                                                        <span className="font-bold text-green-600">+{alt.priceBonus}%</span>
                                                    </div>
                                                )}
                                                <div className="pt-2 border-t border-gray-200">
                                                    <span className="text-purple-600 font-black text-lg">{alt.profitImpact} Profit</span>
                                                </div>
                                            </div>
                                            <div className="mt-4 p-3 bg-gray-50 rounded-xl">
                                                <p className="text-xs font-bold text-gray-500 mb-1">IMPLEMENTATION:</p>
                                                <p className="text-xs text-gray-700">{alt.implementation}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {savingsCalculation && selectedOptimization && (
                                    <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-6">
                                        <h5 className="font-black text-green-900 mb-4 flex items-center gap-2">
                                            <DollarSign className="h-6 w-6" />
                                            Projected Savings with "{selectedOptimization.type}"
                                        </h5>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                            <div className="bg-white rounded-xl p-4">
                                                <p className="text-xs text-gray-500 font-bold mb-1">Current Profit</p>
                                                <p className="text-xl font-black text-gray-900">₹{savingsCalculation.currentProfit.toLocaleString()}</p>
                                            </div>
                                            <div className="bg-white rounded-xl p-4">
                                                <p className="text-xs text-gray-500 font-bold mb-1">Optimized Profit</p>
                                                <p className="text-xl font-black text-green-600">₹{savingsCalculation.optimizedProfit.toLocaleString()}</p>
                                            </div>
                                            <div className="bg-white rounded-xl p-4">
                                                <p className="text-xs text-gray-500 font-bold mb-1">Profit Increase</p>
                                                <p className="text-xl font-black text-green-600">+₹{savingsCalculation.profitIncrease.toLocaleString()}</p>
                                            </div>
                                            <div className="bg-white rounded-xl p-4">
                                                <p className="text-xs text-gray-500 font-bold mb-1">% Improvement</p>
                                                <p className="text-xl font-black text-purple-600">+{savingsCalculation.percentageIncrease}%</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Crop Varieties Tab */}
                        {activeTab === 'varieties' && (
                            <div className="space-y-6">
                                <div className="flex items-start gap-3 bg-indigo-50 border border-indigo-200 rounded-2xl p-4">
                                    <Sparkles className="h-6 w-6 text-indigo-600 flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-indigo-900 mb-1">High-Yielding Varieties (HYV)</h4>
                                        <p className="text-sm text-indigo-700">
                                            Switch to improved varieties for better yields and disease resistance.
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {cropVarieties.map((variety, index) => (
                                        <div key={index} className="border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all">
                                            <div className="flex items-start justify-between mb-4">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-3xl">{variety.icon}</span>
                                                    <div>
                                                        <h5 className="font-black text-gray-900 text-lg">{variety.name}</h5>
                                                        <p className="text-sm text-gray-500">{variety.recommendation}</p>
                                                    </div>
                                                </div>
                                                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                                                    {variety.profitIncrease} More Profit
                                                </span>
                                            </div>
                                            <div className="grid grid-cols-3 gap-4">
                                                <div className="bg-blue-50 rounded-xl p-3">
                                                    <p className="text-xs text-blue-600 font-bold mb-1">Yield Increase</p>
                                                    <p className="text-lg font-black text-blue-900">{variety.yieldIncrease}</p>
                                                </div>
                                                <div className="bg-purple-50 rounded-xl p-3">
                                                    <p className="text-xs text-purple-600 font-bold mb-1">Duration</p>
                                                    <p className="text-lg font-black text-purple-900">{variety.duration}</p>
                                                </div>
                                                <div className="bg-green-50 rounded-xl p-3">
                                                    <p className="text-xs text-green-600 font-bold mb-1">Special Feature</p>
                                                    <p className="text-sm font-bold text-green-900">{variety.specialFeature}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Alternative Crops Tab */}
                        {activeTab === 'alternatives' && (
                            <div className="space-y-6">
                                <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-2xl p-4">
                                    <TrendingUp className="h-6 w-6 text-amber-600 flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-amber-900 mb-1">High-Profit Alternative Crops</h4>
                                        <p className="text-sm text-amber-700">
                                            Consider these alternatives for the same season with potentially higher returns.
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {alternativeCrops.map((alt, index) => (
                                        <div key={index} className="border-2 border-gray-200 rounded-2xl p-6 hover:border-amber-400 hover:shadow-xl transition-all">
                                            <div className="flex items-center gap-2 mb-4">
                                                <span className="text-3xl">{alt.icon}</span>
                                                <h5 className="font-black text-gray-900">{alt.cropName}</h5>
                                            </div>
                                            <div className="space-y-3">
                                                <div className="bg-green-50 rounded-xl p-3">
                                                    <p className="text-xs text-green-600 font-bold mb-1">Profit Range</p>
                                                    <p className="text-lg font-black text-green-900">{alt.profitRange}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-gray-500 font-bold mb-1">Duration</p>
                                                    <p className="text-sm font-bold text-gray-700">{alt.duration}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-gray-500 font-bold mb-1">Key Advantage</p>
                                                    <p className="text-sm text-gray-700">{alt.advantage}</p>
                                                </div>
                                                <div className="pt-2 border-t border-gray-200">
                                                    <p className="text-xs text-indigo-600 font-bold">{alt.suitability}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Profit Tips Tab */}
                        {activeTab === 'tips' && (
                            <div className="space-y-4">
                                <div className="flex items-start gap-3 bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
                                    <Lightbulb className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-yellow-900 mb-1">Actionable Profit Improvement Tips</h4>
                                        <p className="text-sm text-yellow-700">
                                            Practical strategies to maximize your returns.
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    {profitTips.map((tip, index) => (
                                        <div key={index} className="border border-gray-200 rounded-2xl p-5 hover:shadow-md transition-all">
                                            <div className="flex items-start gap-4">
                                                <div className="flex-shrink-0">
                                                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center text-2xl">
                                                        {tip.icon}
                                                    </div>
                                                </div>
                                                <div className="flex-grow">
                                                    <div className="flex items-start justify-between mb-2">
                                                        <div>
                                                            <span className="text-xs font-bold text-purple-600 uppercase">{tip.category}</span>
                                                            <h5 className="font-black text-gray-900 text-lg">{tip.tip}</h5>
                                                        </div>
                                                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ml-2">
                                                            {tip.impact}
                                                        </span>
                                                    </div>
                                                    <p className="text-sm text-gray-600 mb-3">{tip.action}</p>
                                                    <button className="text-sm font-bold text-purple-600 hover:text-purple-700 flex items-center gap-1">
                                                        Learn More <ArrowRight className="h-4 w-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Risk Management Tab */}
                        {activeTab === 'risk' && (
                            <div className="space-y-6">
                                <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-2xl p-4">
                                    <Shield className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-red-900 mb-1">Risk Mitigation Strategies</h4>
                                        <p className="text-sm text-red-700">
                                            Protect your investment and ensure stable returns.
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {riskStrategies.map((strategy, index) => (
                                        <div key={index} className="border-2 border-gray-200 rounded-2xl p-6 hover:border-red-300 hover:shadow-lg transition-all">
                                            <div className="flex items-start gap-4">
                                                <div className="flex-shrink-0 w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                                                    <AlertTriangle className="h-6 w-6 text-red-600" />
                                                </div>
                                                <div className="flex-grow">
                                                    <div className="mb-3">
                                                        <h5 className="font-black text-gray-900 text-lg mb-1">{strategy.risk}</h5>
                                                        <p className="text-sm text-gray-500">Risk Type</p>
                                                    </div>
                                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                        <div className="bg-blue-50 rounded-xl p-3">
                                                            <p className="text-xs text-blue-600 font-bold mb-1">Strategy</p>
                                                            <p className="text-sm font-bold text-blue-900">{strategy.strategy}</p>
                                                        </div>
                                                        <div className="bg-green-50 rounded-xl p-3">
                                                            <p className="text-xs text-green-600 font-bold mb-1">Benefit</p>
                                                            <p className="text-sm font-bold text-green-900">{strategy.benefit}</p>
                                                        </div>
                                                        <div className="bg-purple-50 rounded-xl p-3">
                                                            <p className="text-xs text-purple-600 font-bold mb-1">Action</p>
                                                            <p className="text-sm font-bold text-purple-900">{strategy.action}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="bg-gradient-to-r from-purple-50 to-indigo-50 px-6 py-6 sm:px-8 border-t border-purple-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-2 text-purple-600 font-bold text-sm">
                            <Sparkles className="h-4 w-4" />
                            AI-powered recommendations based on your inputs
                        </div>
                        <button
                            type="button"
                            className="w-full sm:w-auto inline-flex justify-center items-center rounded-2xl px-8 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-black text-sm uppercase tracking-widest hover:from-purple-700 hover:to-indigo-700 shadow-lg shadow-purple-200 transition-all hover:-translate-y-0.5"
                            onClick={onClose}
                        >
                            Got It
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
