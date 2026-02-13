import React, { useState } from 'react';
import { MapPin, Droplets, Banknote, Sprout, Sun, Info, TrendingUp, Calendar, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import CropPlanModal from './CropPlanModal';

export default function RecommendationPanel({ recommendations, formData }) {
    const { t } = useTranslation();
    const [selectedCrop, setSelectedCrop] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    if (!recommendations || recommendations.length === 0) return null;

    const openPlan = (crop) => {
        setSelectedCrop(crop);
        setIsModalOpen(true);
    };

    return (
        <div className="mt-12 space-y-10">
            {/* 1) Title Section */}
            <div className="text-center">
                <h2 className="text-3xl font-extrabold text-gray-900">
                    {t('recommendation.title')}
                </h2>
                <p className="mt-4 text-lg text-gray-500">
                    {t('recommendation.subtitle')}
                </p>
            </div>

            {/* 2) Auto-Detected Info Box */}
            <div className="bg-green-600 rounded-2xl shadow-xl overflow-hidden text-white flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-green-500/50">
                <div className="flex-1 p-6 flex items-center gap-4">
                    <MapPin className="h-8 w-8 text-green-200" />
                    <div>
                        <p className="text-xs uppercase tracking-wider text-green-200 font-bold">{t('recommendation.location')}</p>
                        <p className="text-lg font-bold truncate">{formData.district}, {formData.state}</p>
                    </div>
                </div>
                <div className="flex-1 p-6 flex items-center gap-4">
                    <Sprout className="h-8 w-8 text-green-200" />
                    <div>
                        <p className="text-xs uppercase tracking-wider text-green-200 font-bold">{t('recommendation.soilType')}</p>
                        <p className="text-lg font-bold capitalize">{t(`form.${formData.soilType?.toLowerCase()}`, { defaultValue: formData.soilType || 'TBD' })}</p>
                    </div>
                </div>
                <div className="flex-1 p-6 flex items-center gap-4">
                    <Sun className="h-8 w-8 text-green-200" />
                    <div>
                        <p className="text-xs uppercase tracking-wider text-green-200 font-bold">{t('recommendation.currentSeason')}</p>
                        <p className="text-lg font-bold capitalize">{formData.season}</p>
                    </div>
                </div>
                <div className="flex-1 p-6 flex items-center gap-4">
                    <Banknote className="h-8 w-8 text-green-200" />
                    <div>
                        <p className="text-xs uppercase tracking-wider text-green-200 font-bold">{t('recommendation.budget')}</p>
                        <p className="text-lg font-bold">₹{formData.budget || 'N/A'}</p>
                    </div>
                </div>
                <div className="flex-1 p-6 flex items-center gap-4">
                    <Info className="h-8 w-8 text-green-200" />
                    <div>
                        <p className="text-xs uppercase tracking-wider text-green-200 font-bold">{t('recommendation.farmingType')}</p>
                        <p className="text-lg font-bold capitalize">{t(`plan.${formData.farmingType?.toLowerCase()}`)}</p>
                    </div>
                </div>
            </div>

            {/* 3) Crop Recommendation Cards (3 options) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {recommendations.map((crop, index) => (
                    <div
                        key={crop.name + index}
                        className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group"
                    >
                        {/* Crop Image */}
                        <div className="h-48 overflow-hidden relative">
                            <img
                                src={crop.image || "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=400"}
                                alt={crop.name}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-green-700 shadow-sm">
                                {t('recommendation.recNumber')}{index + 1}
                            </div>
                        </div>

                        {/* Card Content */}
                        <div className="p-6 flex-grow flex flex-col">
                            <h3 className="text-2xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                                {t(`crops.${crop.name.toLowerCase()}`, { defaultValue: crop.name })}
                            </h3>
                            <p className="mt-3 text-sm text-gray-600 line-clamp-3 italic">
                                "{t(`reasons.${crop.why.toLowerCase().replace(/[^a-z0-9]/g, '_')}`, { defaultValue: crop.why })}"
                            </p>

                            <div className="mt-6 space-y-3">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-500 flex items-center gap-1">
                                        <Banknote className="h-4 w-4" /> {t('recommendation.costPerAcre')}:
                                    </span>
                                    <span className="font-bold text-gray-900 font-mono">₹{crop.cost_per_acre}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-500 flex items-center gap-1">
                                        <TrendingUp className="h-4 w-4" /> {t('recommendation.expectedYield')}:
                                    </span>
                                    <span className="font-bold text-gray-900">{crop.expected_yield_range || crop.yield_per_acre}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-500 flex items-center gap-1">
                                        <Droplets className="h-4 w-4" /> {t('recommendation.waterNeeds')}:
                                    </span>
                                    <span className={`px-2 py-0.5 rounded text-xs font-bold capitalize ${crop.water === 'high' ? 'bg-blue-100 text-blue-700' :
                                        crop.water === 'medium' ? 'bg-cyan-100 text-cyan-700' : 'bg-green-100 text-green-700'
                                        }`}>
                                        {t(`recommendation.${crop.water}`)}
                                    </span>
                                </div>
                            </div>

                            {crop.weatherAdvice && (
                                <div className="mt-4 p-2 bg-amber-50 rounded border border-amber-100 text-xs text-amber-800 font-medium">
                                    {crop.weatherAdvice}
                                </div>
                            )}

                            <button
                                onClick={() => openPlan(crop)}
                                className="mt-8 w-full py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-green-600 transition-colors flex items-center justify-center gap-2 group/btn"
                            >
                                {t('recommendation.viewPlan')} <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* 4) When “View Plan” is clicked - Detailed Plan Modal */}
            <CropPlanModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                crop={selectedCrop}
                plan={selectedCrop?.plans?.[formData.farmingType?.toLowerCase()] || selectedCrop?.plan}
                farmingType={formData.farmingType}
                landSize={formData.landSize}
            />
        </div>
    );
}
