import React from 'react';
import { X, Droplets, Clock, Scaling, Info, AlertCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function WaterManagementModal({ isOpen, onClose, recommendations, formData }) {
    const { t } = useTranslation();
    if (!isOpen) return null;

    const hasData = recommendations && recommendations.length > 0;
    const landSize = parseFloat(formData?.landSize) || 0;

    // Helper to calculate water volume
    const calculateWaterVolume = (waterNeed, landSize) => {
        if (!landSize) return 0;
        let depthInMeters = 0;
        switch (waterNeed?.toLowerCase()) {
            case 'high': depthInMeters = 0.05; break; // 5cm
            case 'medium': depthInMeters = 0.03; break; // 3cm
            case 'low': depthInMeters = 0.02; break; // 2cm
            default: depthInMeters = 0.03;
        }
        // 1 Acre = 4047 m2. Volume = Area * Depth * 1000 (Liters/m3)
        return Math.round(landSize * 4047 * depthInMeters);
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={onClose}></div>

                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                <div className="relative z-10 inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
                    {/* Header */}
                    <div className="bg-blue-600 px-6 py-4 flex justify-between items-center text-white">
                        <div className="flex items-center gap-3">
                            <Droplets className="h-6 w-6 text-blue-100" />
                            <h3 className="text-xl font-bold leading-6" id="modal-title">
                                {t('features.water')} - {t('plan.detailedPlan')}
                            </h3>
                        </div>
                        <button onClick={onClose} className="text-blue-100 hover:text-white transition-colors">
                            <X className="h-6 w-6" />
                        </button>
                    </div>

                    <div className="bg-white px-6 py-6 overflow-y-auto max-h-[70vh]">
                        {!hasData ? (
                            <div className="text-center py-10">
                                <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                <p className="text-gray-500 italic">
                                    {t('waterPortal.noData')}
                                </p>
                                <button
                                    onClick={onClose}
                                    className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold"
                                >
                                    {t('form.getRec')}
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-8">
                                {/* Context Info */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-blue-50 p-4 rounded-xl border border-blue-100">
                                    <div className="flex items-center gap-2">
                                        <Scaling className="h-5 w-5 text-blue-500" />
                                        <div>
                                            <p className="text-[10px] uppercase font-bold text-blue-400">{t('form.landSize')}</p>
                                            <p className="text-sm font-bold text-blue-900">{landSize} Acres</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Clock className="h-5 w-5 text-blue-500" />
                                        <div>
                                            <p className="text-[10px] uppercase font-bold text-blue-400">{t('form.season')}</p>
                                            <p className="text-sm font-bold text-blue-900">{formData?.season}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Info className="h-5 w-5 text-blue-500" />
                                        <div>
                                            <p className="text-[10px] uppercase font-bold text-blue-400">{t('form.soilType')}</p>
                                            <p className="text-sm font-bold text-blue-900 capitalize">{t(`form.${formData?.soilType?.toLowerCase()}`, { defaultValue: formData?.soilType })}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Per Crop Irrigation Details */}
                                <div className="space-y-6">
                                    <h4 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                        {t('waterPortal.irrigationSchedule')}
                                    </h4>

                                    <div className="grid grid-cols-1 gap-6">
                                        {recommendations.slice(0, 3).map((crop, index) => {
                                            const plan = crop.plans?.[formData?.farmingType?.toLowerCase()] || crop.plan;
                                            const waterVolume = calculateWaterVolume(crop.water, landSize);

                                            return (
                                                <div key={crop.name + index} className="border border-gray-100 rounded-2xl p-6 hover:shadow-md transition-shadow">
                                                    <div className="flex items-center justify-between mb-4">
                                                        <h5 className="text-xl font-bold text-gray-900">
                                                            {t(`crops.${crop.name?.toLowerCase()}`, { defaultValue: crop.name })}
                                                        </h5>
                                                        <span className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase ${crop.water === 'high' ? 'bg-blue-100 text-blue-700' :
                                                                crop.water === 'medium' ? 'bg-cyan-100 text-cyan-700' : 'bg-green-100 text-green-700'
                                                            }`}>
                                                            {t(`recommendation.${crop.water}`, { defaultValue: crop.water })} {t('recommendation.waterNeeds')}
                                                        </span>
                                                    </div>

                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                        <div className="space-y-4">
                                                            <div className="flex gap-3">
                                                                <Clock className="h-5 w-5 text-blue-500 mt-1" />
                                                                <div>
                                                                    <p className="text-xs font-bold text-gray-400 uppercase">{t('waterPortal.timing')}</p>
                                                                    <p className="text-sm text-gray-700 mt-1">
                                                                        {t(`plans.irrigation.${plan?.irrigation_frequency?.toLowerCase().replace(/[^a-z0-9]/g, '_')}`, {
                                                                            defaultValue: plan?.irrigation_frequency || t('plan.standardIrrigation')
                                                                        })}
                                                                    </p>
                                                                </div>
                                                            </div>

                                                            <div className="flex gap-3">
                                                                <Info className="h-5 w-5 text-amber-500 mt-1" />
                                                                <div>
                                                                    <p className="text-xs font-bold text-gray-400 uppercase">{t('waterPortal.criticalStages')}</p>
                                                                    <p className="text-sm text-gray-700 mt-1 italic">
                                                                        {crop.water_critical_stages || t('waterPortal.standardCriticalStages')}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className="bg-blue-50/50 rounded-xl p-4 border border-blue-100">
                                                            <div className="flex items-center gap-2 mb-2">
                                                                <Droplets className="h-5 w-5 text-blue-600" />
                                                                <p className="text-sm font-bold text-blue-800">{t('waterPortal.quantityEstimate')}</p>
                                                            </div>
                                                            <p className="text-3xl font-extrabold text-blue-900">
                                                                {waterVolume.toLocaleString()} <span className="text-sm font-bold text-blue-600">Liters</span>
                                                            </p>
                                                            <p className="text-[10px] text-blue-500 mt-2">
                                                                {t('waterPortal.volumeNote', { landSize: landSize })}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="bg-gray-50 px-6 py-4 flex flex-row-reverse">
                        <button
                            type="button"
                            className="bg-blue-600 text-white px-8 py-2 rounded-xl font-bold hover:bg-blue-700 transition-colors"
                            onClick={onClose}
                        >
                            {t('plan.gotIt')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
