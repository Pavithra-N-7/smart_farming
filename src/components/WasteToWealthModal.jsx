import React, { useState, useEffect } from 'react';
import { X, Sprout, TrendingUp, BookOpen, Volume2, Info, ArrowRight, Wallet, Lightbulb } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getWasteStrategy, getGovernmentInfo } from '../utils/wasteManagementData';

export default function WasteToWealthModal({ isOpen, onClose, crop, landSize, farmingType }) {
    const { t, i18n } = useTranslation();
    const [strategy, setStrategy] = useState(null);
    const [activeMethodIndex, setActiveMethodIndex] = useState(0);
    const govInfo = getGovernmentInfo();

    useEffect(() => {
        if (crop && isOpen) {
            const data = getWasteStrategy(crop.name);
            setStrategy(data);
            setActiveMethodIndex(0);
        }
    }, [crop, isOpen]);

    const speakGuidance = (method) => {
        if (!window.speechSynthesis || !method) return;
        const text = `${method.title}. ${method.description}. Steps are: ${method.steps.join('. ')}`;
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = i18n.language;
        window.speechSynthesis.speak(utterance);
    };

    if (!isOpen || !crop || !strategy) return null;

    const currentMethod = strategy.methods[activeMethodIndex];
    const acres = parseFloat(landSize) || 1;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                <div className="fixed inset-0 bg-gray-900 bg-opacity-75 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                <div className="relative inline-block align-bottom bg-white rounded-3xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-5xl sm:w-full border border-gray-100">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-emerald-600 to-teal-700 px-6 py-6 sm:px-8 flex justify-between items-center text-white">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-white bg-opacity-20 rounded-2xl">
                                <Sprout className="h-8 w-8 text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black tracking-tight" id="modal-title">
                                    {t('wasteWealth.title', { defaultValue: 'Agri Recycle: Waste to Wealth' })}
                                </h3>
                                <p className="text-emerald-50 text-sm font-medium opacity-90">
                                    {t('wasteWealth.byproduct', { defaultValue: 'Resources from' })} {t(`crops.${crop.name.toLowerCase()}`, { defaultValue: crop.name })}: {strategy.byproduct}
                                </p>
                            </div>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-all">
                            <X className="h-6 w-6" />
                        </button>
                    </div>

                    <div className="bg-white flex flex-col md:flex-row h-[70vh]">
                        {/* Sidebar: Methods List */}
                        <div className="w-full md:w-80 bg-gray-50 border-r border-gray-100 overflow-y-auto p-4 shrink-0">
                            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 px-2">{t('wasteWealth.methods', { defaultValue: 'Conversion Methods' })}</h4>
                            <div className="space-y-2">
                                {strategy.methods.map((method, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setActiveMethodIndex(idx)}
                                        className={`w-full text-left p-4 rounded-2xl transition-all flex items-center gap-3 border ${activeMethodIndex === idx
                                            ? 'bg-white border-emerald-200 shadow-md text-emerald-900 ring-2 ring-emerald-50'
                                            : 'bg-transparent border-transparent text-gray-600 hover:bg-gray-100'}`}
                                    >
                                        <div className={`p-2 rounded-xl ${activeMethodIndex === idx ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-200 text-gray-500'}`}>
                                            <Lightbulb size={20} />
                                        </div>
                                        <span className="font-bold text-sm">{method.title}</span>
                                    </button>
                                ))}
                            </div>

                            {/* Gov Schemes Card */}
                            <div className="mt-8 bg-emerald-900 rounded-2xl p-5 text-white">
                                <h5 className="font-black text-sm mb-2 flex items-center gap-2">
                                    <TrendingUp size={16} className="text-emerald-400" />
                                    {t('wasteWealth.govTitle', { defaultValue: 'Govt Schemes' })}
                                </h5>
                                <p className="text-xs text-emerald-100 font-medium leading-relaxed mb-3">
                                    {govInfo.scheme}
                                </p>
                                <div className="p-3 bg-white bg-opacity-10 rounded-xl text-[10px] font-bold border border-white border-opacity-10">
                                    {govInfo.market}
                                </div>
                            </div>
                        </div>

                        {/* Main Content Area */}
                        <div className="flex-1 overflow-y-auto bg-white p-6 sm:p-10">
                            {currentMethod ? (
                                <div className="max-w-3xl">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <h4 className="text-3xl font-black text-gray-900 mb-2">{currentMethod.title}</h4>
                                            <p className="text-gray-500 font-medium text-lg leading-relaxed">{currentMethod.description}</p>
                                        </div>
                                        <button
                                            onClick={() => speakGuidance(currentMethod)}
                                            className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl hover:bg-emerald-100 transition-all border border-emerald-100"
                                            title="Listen to Guidance"
                                        >
                                            <Volume2 size={24} />
                                        </button>
                                    </div>

                                    {/* Stats Grid */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                                        <div className="bg-orange-50 border border-orange-100 rounded-3xl p-6 flex items-center gap-4">
                                            <div className="p-3 bg-orange-100 text-orange-600 rounded-2xl">
                                                <Wallet size={24} />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-orange-700 uppercase tracking-tighter">{t('wasteWealth.setupCost', { defaultValue: 'Est. Setup Cost' })}</p>
                                                <p className="text-xl font-black text-orange-900">₹{currentMethod.setupCost.toLocaleString()}</p>
                                            </div>
                                        </div>
                                        <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-6 flex items-center gap-4">
                                            <div className="p-3 bg-emerald-100 text-emerald-600 rounded-2xl">
                                                <TrendingUp size={24} />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-emerald-700 uppercase tracking-tighter">{t('wasteWealth.incomePotential', { defaultValue: 'Addl. Income / Acre' })}</p>
                                                <p className="text-xl font-black text-emerald-900">₹{(currentMethod.incomePotential * acres).toLocaleString()}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-10">
                                        {/* Materials */}
                                        <div>
                                            <h5 className="font-black text-gray-900 mb-4 flex items-center gap-2 uppercase tracking-widest text-xs">
                                                <Info size={16} className="text-blue-500" />
                                                {t('wasteWealth.materials', { defaultValue: 'Required Materials' })}
                                            </h5>
                                            <p className="bg-blue-50 text-blue-800 p-4 rounded-2xl font-bold border border-blue-100">
                                                {currentMethod.materials}
                                            </p>
                                        </div>

                                        {/* Steps */}
                                        <div>
                                            <h5 className="font-black text-gray-900 mb-6 flex items-center gap-2 uppercase tracking-widest text-xs">
                                                <BookOpen size={16} className="text-emerald-500" />
                                                {t('wasteWealth.steps', { defaultValue: 'Step-by-Step Implementation' })}
                                            </h5>
                                            <div className="space-y-4">
                                                {currentMethod.steps.map((step, idx) => (
                                                    <div key={idx} className="flex gap-4 group">
                                                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-black text-gray-400 text-sm group-hover:bg-emerald-500 group-hover:text-white transition-all">
                                                            {idx + 1}
                                                        </div>
                                                        <div className="bg-gray-50 rounded-2xl p-4 flex-1 border border-transparent group-hover:border-emerald-100 group-hover:bg-white transition-all">
                                                            <p className="text-gray-700 font-medium">{step}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-center p-10">
                                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6 text-gray-400">
                                        <Info size={40} />
                                    </div>
                                    <h4 className="text-xl font-black text-gray-900 mb-2">Select a Method</h4>
                                    <p className="text-gray-500 font-medium">Choose a conversion technique from the left sidebar to see details.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="bg-gray-50 px-6 py-6 sm:px-8 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-2 text-gray-500 font-bold text-xs uppercase tracking-widest">
                            <TrendingUp className="h-4 w-4 text-emerald-500" />
                            {t('wasteWealth.impact', { defaultValue: 'Sustainable Farming • Zero Waste' })}
                        </div>
                        <button
                            type="button"
                            className="w-full sm:w-auto inline-flex justify-center items-center rounded-2xl px-10 py-3 bg-emerald-600 text-white font-black text-sm uppercase tracking-widest hover:bg-emerald-700 shadow-xl shadow-emerald-100 transition-all hover:-translate-y-0.5"
                            onClick={onClose}
                        >
                            {t('plan.gotIt', { defaultValue: 'Apply Advice' })}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
