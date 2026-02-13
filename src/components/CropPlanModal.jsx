import React from 'react';
import { X, Calendar, Droplets, FlaskConical, AlertTriangle, TrendingUp, Info, MousePointer2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function CropPlanModal({ isOpen, onClose, crop, plan, farmingType, landSize }) {
    const { t } = useTranslation();
    if (!isOpen || !crop) return null;

    const totalCost = (crop.cost_per_acre || 0) * (landSize || 1);

    // Dynamic advice generator for "More Details"
    const getHarvestingAdvice = (cropName) => {
        if (!cropName) return "Harvest at peak maturity based on color and size. Consult local market for premium timing.";
        const name = cropName.toLowerCase();
        if (name.includes('rice')) return "Harvest when grains turn golden and moisture is around 20%. Drain water 10 days before harvest.";
        if (name.includes('cashew')) return "Collect fallen nuts daily. Separate nuts from apples immediately. Dry for 2-3 days.";
        if (name.includes('wheat')) return "Harvest when grains are hard and straw turns yellow/brittle. Check moisture level.";
        if (name.includes('cotton')) return "Pick when bolls are fully open. Avoid moisture; pick in dry morning after dew evaporates.";
        return "Harvest at peak maturity based on color and size. Consult local market for premium timing.";
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={onClose}></div>

                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                <div className="relative z-10 inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
                    <div className="bg-green-600 px-4 py-4 sm:px-6 flex justify-between items-center text-white">
                        <div>
                            <h3 className="text-xl font-bold leading-6" id="modal-title">
                                {t(`crops.${crop.name?.toLowerCase()}`, { defaultValue: crop.name })} - {t('plan.detailedPlan')} {farmingType?.toLowerCase() === 'organic' ? t('plan.organic') : t('plan.chemical')} {t('form.plan')}
                            </h3>
                            <p className="text-green-100 text-sm mt-1 italic">
                                {t('plan.optimized')}
                            </p>
                        </div>
                        <button onClick={onClose} className="text-green-100 hover:text-white transition-colors">
                            <X className="h-6 w-6" />
                        </button>
                    </div>

                    <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4 border-b">
                        <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100 mb-6">
                            <div>
                                <p className="text-xs uppercase tracking-wider text-gray-500 font-bold">{t('recommendation.costPerAcre')}</p>
                                <p className="text-lg font-extrabold text-gray-900">₹{crop.cost_per_acre}</p>
                                <p className="text-[10px] text-gray-400">{t('plan.totalForAcres', { acres: landSize })}: ₹{totalCost.toLocaleString()}</p>
                            </div>
                            <div>
                                <p className="text-xs uppercase tracking-wider text-gray-500 font-bold">{t('recommendation.expectedYield')}</p>
                                <p className="text-lg font-extrabold text-gray-900">{crop.expected_yield_range || crop.yield_per_acre || 'TBD'}</p>
                                <p className="text-[10px] text-gray-400">{t('plan.duration')}: {crop.duration || 'N/A'}</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {/* Soil Suitability */}
                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <Info className="h-6 w-6 text-purple-500" />
                                </div>
                                <div>
                                    <h4 className="text-md font-bold text-gray-900">{t('plan.soilSuitability', { defaultValue: 'Soil Suitability' })}</h4>
                                    <p className="text-sm text-gray-600 mt-1 capitalize">
                                        {crop.soil?.map(s => t(`form.${s.toLowerCase()}`, { defaultValue: s })).join(', ')}
                                    </p>
                                </div>
                            </div>

                            {/* Timeline */}
                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <Calendar className="h-6 w-6 text-green-500" />
                                </div>
                                <div>
                                    <h4 className="text-md font-bold text-gray-900">{t('plan.timeline')}</h4>
                                    <p className="text-sm text-gray-600 mt-1">{t(`plans.timeline.${plan?.planting_timeline?.toLowerCase().replace(/[^a-z0-9]/g, '_')}`, { defaultValue: plan?.planting_timeline || t('plan.standardSchedule') })}</p>
                                </div>
                            </div>

                            {/* Fertilizer */}
                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <FlaskConical className="h-6 w-6 text-blue-500" />
                                </div>
                                <div>
                                    <h4 className="text-md font-bold text-gray-900">{t('plan.fertilizer')}</h4>
                                    <p className="text-sm text-gray-600 mt-1">{t(`plans.fertilizer.${plan?.fertilizer_schedule?.toLowerCase().replace(/[^a-z0-9]/g, '_')}`, { defaultValue: plan?.fertilizer_schedule || crop.fertilizer || t('plan.standardFertilizer') })}</p>
                                </div>
                            </div>

                            {/* Irrigation */}
                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <Droplets className="h-6 w-6 text-cyan-500" />
                                </div>
                                <div className="w-full">
                                    <h4 className="text-md font-bold text-gray-900">{t('plan.irrigation')}</h4>
                                    <p className="text-sm text-gray-600 mt-1">{t(`plans.irrigation.${plan?.irrigation_frequency?.toLowerCase().replace(/[^a-z0-9]/g, '_')}`, { defaultValue: plan?.irrigation_frequency || t('plan.standardIrrigation') })}</p>
                                </div>
                            </div>

                            {/* Pests */}
                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <AlertTriangle className="h-6 w-6 text-amber-500" />
                                </div>
                                <div className="w-full">
                                    <h4 className="text-md font-bold text-gray-900">{t('plan.pests')}</h4>
                                    <p className="text-sm text-gray-600 mt-1">{t(`plans.pests.${plan?.pest_risks?.toLowerCase().replace(/[^a-z0-9]/g, '_')}`, { defaultValue: plan?.pest_risks || t('plan.standardPests') })}</p>
                                </div>
                            </div>

                            {/* Profit */}
                            <div className="bg-green-50 border border-green-100 rounded-lg p-4 flex gap-4">
                                <div className="flex-shrink-0">
                                    <TrendingUp className="h-6 w-6 text-green-600" />
                                </div>
                                <div className="w-full">
                                    <h4 className="text-md font-bold text-green-900">{t('plan.profit')}</h4>
                                    <p className="text-lg font-extrabold text-green-700 mt-1">
                                        {t(`plans.profit.${plan?.profit_range?.toLowerCase().replace(/[^a-z0-9]/g, '_')}`, { defaultValue: plan?.profit_range || crop.profit_range || 'TBD' })}
                                    </p>
                                    <p className="text-xs text-green-600 italic">{t('plan.marketTrends')}</p>
                                </div>
                            </div>

                            {/* Harvesting Tips */}
                            <div className="flex gap-4 pb-4">
                                <div className="flex-shrink-0">
                                    <MousePointer2 className="h-6 w-6 text-indigo-500" />
                                </div>
                                <div>
                                    <h4 className="text-md font-bold text-gray-900">{t('plan.harvestingTips', { defaultValue: 'Harvesting & Market Advice' })}</h4>
                                    <p className="text-sm text-gray-600 mt-1 italic">
                                        {crop.name ? t(`plans.harvest.${crop.name.toLowerCase()}`, { defaultValue: getHarvestingAdvice(crop.name) }) : 'N/A'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                        <button
                            type="button"
                            className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm"
                            onClick={onClose}
                        >
                            {t('plan.gotIt')}
                        </button>
                    </div>
                </div >
            </div >
        </div >
    );
}
