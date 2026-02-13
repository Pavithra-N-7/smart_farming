import React, { useState, useEffect } from 'react';
import { X, TrendingUp, Wallet, AlertCircle, ShoppingBag, BarChart3, Info, Volume2, HelpCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { calculateFinancials, getMarketIntelligence } from '../utils/yieldCalculations';
import AIOptimizationModal from './AIOptimizationModal';

export default function YieldPortalModal({ isOpen, onClose, crop, landSize, farmingType, season, state, soilType }) {
    const { t, i18n } = useTranslation();
    const [marketPrice, setMarketPrice] = useState(0);
    const [financials, setFinancials] = useState(null);
    const [intelligence, setIntelligence] = useState(null);
    const [isAIModalOpen, setIsAIModalOpen] = useState(false);

    useEffect(() => {
        if (crop && isOpen) {
            const initialFinancials = calculateFinancials(crop, landSize, farmingType);
            setFinancials(initialFinancials);
            setMarketPrice(Math.round(initialFinancials.estimatedMarketPrice));
            setIntelligence(getMarketIntelligence(crop, initialFinancials, i18n.language));
        }
    }, [crop, isOpen, landSize, farmingType, i18n.language]);

    const handlePriceChange = (e) => {
        const newPrice = parseFloat(e.target.value) || 0;
        setMarketPrice(newPrice);
        const updatedFinancials = calculateFinancials(crop, landSize, farmingType, newPrice);
        setFinancials(updatedFinancials);
        setIntelligence(getMarketIntelligence(crop, updatedFinancials, i18n.language));
    };

    const speakSummary = () => {
        if (!window.speechSynthesis || !financials) return;
        const summary = `${t('crops.' + crop.name.toLowerCase(), { defaultValue: crop.name })} yield analysis. 
            Expected total production is ${financials.totalYield.toFixed(1)} quintals. 
            Estimated net profit is ${Math.round(financials.netProfit)} rupees. 
            ${intelligence.storageAdvice}`;

        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(summary);
        utterance.lang = i18n.language;
        window.speechSynthesis.speak(utterance);
    };

    if (!isOpen || !crop || !financials) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                <div className="fixed inset-0 bg-gray-900 bg-opacity-75 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                <div className="relative inline-block align-bottom bg-white rounded-3xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full border border-gray-100">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-green-600 to-emerald-700 px-6 py-6 sm:px-8 flex justify-between items-center text-white">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-white bg-opacity-20 rounded-2xl">
                                <BarChart3 className="h-8 w-8 text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black tracking-tight" id="modal-title">
                                    {t('yieldPortal.title', { defaultValue: 'Yield & Profit Analysis' })}
                                </h3>
                                <p className="text-green-50 text-sm font-medium opacity-90">
                                    {t('crops.' + crop.name.toLowerCase(), { defaultValue: crop.name })} • {landSize} {t('form.landSize', { defaultValue: 'Acres' })} • {farmingType}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={speakSummary}
                                className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-all"
                                title="Listen to Summary"
                            >
                                <Volume2 className="h-6 w-6" />
                            </button>
                            <button onClick={onClose} className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-all">
                                <X className="h-6 w-6" />
                            </button>
                        </div>
                    </div>

                    <div className="bg-white px-6 py-8 sm:px-8 max-h-[75vh] overflow-y-auto">
                        {/* Top Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                            <div className="bg-green-50 border border-green-100 rounded-3xl p-6 relative overflow-hidden group">
                                <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform">
                                    <TrendingUp size={100} />
                                </div>
                                <p className="text-xs uppercase font-bold text-green-600 tracking-wider mb-2">{t('yieldPortal.expectedProduction', { defaultValue: 'Expected Production' })}</p>
                                <h4 className="text-3xl font-black text-green-900">{financials.totalYield.toFixed(1)} <span className="text-lg font-bold">Qtl</span></h4>
                                <p className="text-sm text-green-700 mt-1 font-medium italic">Avg: {financials.avgYieldPerAcre} Qtl/Acre</p>
                            </div>

                            <div className="bg-blue-50 border border-blue-100 rounded-3xl p-6 relative overflow-hidden group">
                                <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform">
                                    <Wallet size={100} />
                                </div>
                                <p className="text-xs uppercase font-bold text-blue-600 tracking-wider mb-2">{t('yieldPortal.investment', { defaultValue: 'Total Investment' })}</p>
                                <h4 className="text-3xl font-black text-blue-900">₹{Math.round(financials.totalInvestment).toLocaleString()}</h4>
                                <p className="text-sm text-blue-700 mt-1 font-medium italic">₹{Math.round(financials.totalCostPerAcre)} / Acre</p>
                            </div>

                            <div className={`rounded-3xl p-6 relative overflow-hidden group border ${financials.netProfit > 0 ? 'bg-emerald-50 border-emerald-100' : 'bg-red-50 border-red-100'}`}>
                                <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform">
                                    <ShoppingBag size={100} />
                                </div>
                                <p className="text-xs uppercase font-bold tracking-wider mb-2 group-hover:text-opacity-80 transition-opacity">
                                    {financials.netProfit > 0 ? t('yieldPortal.netProfit', { defaultValue: 'Net Profit' }) : t('yieldPortal.projectedLoss', { defaultValue: 'Projected Loss' })}
                                </p>
                                <h4 className={`text-3xl font-black ${financials.netProfit > 0 ? 'text-emerald-900' : 'text-red-900'}`}>
                                    ₹{Math.round(financials.netProfit).toLocaleString()}
                                </h4>
                                <p className={`text-sm mt-1 font-medium italic ${financials.netProfit > 0 ? 'text-emerald-700' : 'text-red-700'}`}>
                                    {financials.netProfit > 0 ? t('yieldPortal.profitable', { defaultValue: 'Profitable Scenario' }) : t('yieldPortal.warning', { defaultValue: 'Check Market Strategy' })}
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                            {/* Left Column: Input & Cost Breakdown */}
                            <div className="space-y-8">
                                <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100">
                                    <div className="flex justify-between items-center mb-4">
                                        <h5 className="font-black text-gray-900 flex items-center gap-2">
                                            <TrendingUp size={18} className="text-green-600" />
                                            {t('yieldPortal.priceConfig', { defaultValue: 'Revenue Calculator' })}
                                        </h5>
                                        <div className="bg-white px-3 py-1 rounded-full border border-gray-200 text-xs font-bold text-gray-500">
                                            {t('yieldPortal.live', { defaultValue: 'Market Estimate' })}
                                        </div>
                                    </div>
                                    <label className="block text-sm font-bold text-gray-600 mb-2">
                                        {t('yieldPortal.marketPrice', { defaultValue: 'Current Market Price (₹/Quintal)' })}
                                    </label>
                                    <input
                                        type="number"
                                        value={marketPrice}
                                        onChange={handlePriceChange}
                                        className="w-full bg-white border-2 border-gray-200 rounded-2xl px-4 py-3 font-black text-xl text-green-700 focus:border-green-500 outline-none transition-all shadow-sm"
                                    />
                                    <div className="mt-4 grid grid-cols-2 gap-4">
                                        <div className="p-3 bg-white rounded-2xl border border-gray-100 flex flex-col">
                                            <span className="text-[10px] uppercase font-bold text-gray-400 leading-none mb-1">{t('yieldPortal.breakEvenPrice', { defaultValue: 'Break-even Price' })}</span>
                                            <span className="font-bold text-blue-600">₹{Math.round(financials.breakEvenPrice)}/Qtl</span>
                                        </div>
                                        <div className="p-3 bg-white rounded-2xl border border-gray-100 flex flex-col">
                                            <span className="text-[10px] uppercase font-bold text-gray-400 leading-none mb-1">{t('yieldPortal.risk', { defaultValue: 'Risk Level' })}</span>
                                            <span className={`font-bold ${financials.riskLevel === 'High' ? 'text-red-500' : financials.riskLevel === 'Low' ? 'text-green-500' : 'text-amber-500'}`}>
                                                {financials.riskLevel}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h5 className="font-black text-gray-900 mb-4 flex items-center gap-2">
                                        <Wallet size={18} className="text-blue-600" />
                                        {t('yieldPortal.costBreakdown', { defaultValue: 'Detailed Cost Breakdown' })}
                                    </h5>
                                    <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
                                        <table className="min-w-full divide-y divide-gray-100">
                                            <thead className="bg-gray-50">
                                                <tr>
                                                    <th className="px-4 py-3 text-left text-[10px] font-black text-gray-500 uppercase tracking-wider">{t('yieldPortal.category', { defaultValue: 'Category' })}</th>
                                                    <th className="px-4 py-3 text-right text-[10px] font-black text-gray-500 uppercase tracking-wider">{t('yieldPortal.perAcre', { defaultValue: 'Per Acre' })}</th>
                                                    <th className="px-4 py-3 text-right text-[10px] font-black text-gray-500 uppercase tracking-wider">{t('yieldPortal.total', { defaultValue: 'Total' })}</th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-white divide-y divide-gray-100">
                                                {Object.entries(financials.costs).map(([cat, val]) => (
                                                    <tr key={cat} className="hover:bg-gray-50 transition-colors">
                                                        <td className="px-4 py-3 whitespace-nowrap text-sm font-bold text-gray-700 capitalize">{cat}</td>
                                                        <td className="px-4 py-3 whitespace-nowrap text-sm font-bold text-gray-900 text-right">₹{Math.round(val).toLocaleString()}</td>
                                                        <td className="px-4 py-3 whitespace-nowrap text-sm font-black text-blue-600 text-right">₹{Math.round(val * landSize).toLocaleString()}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Market Intelligence */}
                            <div className="space-y-8">
                                <div className="bg-indigo-50 rounded-3xl p-8 border border-indigo-100 relative overflow-hidden">
                                    <div className="absolute -right-10 -bottom-10 text-indigo-200 rotate-12">
                                        <ShoppingBag size={180} />
                                    </div>
                                    <h5 className="font-black text-indigo-900 mb-6 flex items-center gap-2 relative z-10 text-lg">
                                        <AlertCircle className="h-6 w-6" />
                                        {t('yieldPortal.marketStrategy', { defaultValue: 'Market Intelligence' })}
                                    </h5>

                                    <div className="space-y-6 relative z-10">
                                        <div className="flex gap-4">
                                            <div className="flex-shrink-0 w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center font-bold text-indigo-600">01</div>
                                            <div>
                                                <h6 className="font-bold text-indigo-900 text-sm mb-1">{t('yieldPortal.sellingStrategy', { defaultValue: 'Storage vs Selling' })}</h6>
                                                <p className="text-indigo-700 text-sm opacity-90 leading-relaxed font-medium">{intelligence.storageAdvice}</p>
                                            </div>
                                        </div>

                                        <div className="flex gap-4">
                                            <div className="flex-shrink-0 w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center font-bold text-indigo-600">02</div>
                                            <div>
                                                <h6 className="font-bold text-indigo-900 text-sm mb-1">{t('yieldPortal.mandiTips', { defaultValue: 'Direct Market Advice' })}</h6>
                                                <p className="text-indigo-700 text-sm opacity-90 leading-relaxed font-medium">{intelligence.mandiOption}</p>
                                            </div>
                                        </div>

                                        <div className="flex gap-4">
                                            <div className="flex-shrink-0 w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center font-bold text-indigo-600">03</div>
                                            <div>
                                                <h6 className="font-bold text-indigo-900 text-sm mb-1">{t('yieldPortal.governmentSupport', { defaultValue: 'MSP & Loss Prevention' })}</h6>
                                                <p className="text-indigo-700 text-sm opacity-90 leading-relaxed font-medium">{intelligence.mspInfo} {intelligence.lossPrevention}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div
                                    onClick={() => setIsAIModalOpen(true)}
                                    className="bg-green-600 rounded-3xl p-8 text-white relative flex items-center gap-6 group hover:bg-green-700 transition-colors cursor-pointer"
                                >
                                    <div className="p-4 bg-white bg-opacity-20 rounded-2xl group-hover:scale-110 transition-transform">
                                        <HelpCircle size={32} />
                                    </div>
                                    <div>
                                        <h6 className="text-xl font-black mb-1">{t('yieldPortal.askAi', { defaultValue: 'Improve Your Profit?' })}</h6>
                                        <p className="text-green-50 text-sm font-medium opacity-80">{t('yieldPortal.askAiDesc', { defaultValue: 'Ask our AI about fertilizer optimization or better crop varieties.' })}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gray-50 px-6 py-6 sm:px-8 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-2 text-gray-500 font-bold text-sm">
                            <Info className="h-4 w-4" />
                            {t('yieldPortal.disclaimer', { defaultValue: 'Estimates based on regional averages and user inputs.' })}
                        </div>
                        <button
                            type="button"
                            className="w-full sm:w-auto inline-flex justify-center items-center rounded-2xl px-8 py-3 bg-green-600 text-white font-black text-sm uppercase tracking-widest hover:bg-green-700 shadow-lg shadow-green-200 transition-all hover:-translate-y-0.5"
                            onClick={onClose}
                        >
                            {t('plan.gotIt', { defaultValue: 'Back to Assistant' })}
                        </button>
                    </div>
                </div>
            </div>

            {/* AI Optimization Modal */}
            <AIOptimizationModal
                isOpen={isAIModalOpen}
                onClose={() => setIsAIModalOpen(false)}
                crop={crop}
                landSize={landSize}
                farmingType={farmingType}
                financials={financials}
                season={season}
                state={state}
                soilType={soilType}
            />
        </div>
    );
}
