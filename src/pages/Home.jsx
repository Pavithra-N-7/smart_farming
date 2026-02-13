import React, { useState } from 'react';
import Hero from '../components/Hero';
import FarmingForm from '../components/FarmingForm';
import WaterManagementModal from '../components/WaterManagementModal';
import DiseaseDiagnosisModal from '../components/DiseaseDiagnosisModal';
import YieldPortalModal from '../components/YieldPortalModal';
import WasteToWealthModal from '../components/WasteToWealthModal';
import { CloudRain, Sun, Sprout, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getSeason } from '../utils/season';

export default function Home() {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        state: '',
        district: '',
        season: getSeason(),
        soilType: '',
        waterSource: '',
        budget: '',
        landSize: '',
        farmingType: 'chemical'
    });
    const [recommendations, setRecommendations] = useState([]);
    const [isWaterModalOpen, setIsWaterModalOpen] = useState(false);
    const [isDiseaseModalOpen, setIsDiseaseModalOpen] = useState(false);
    const [isYieldPortalOpen, setIsYieldPortalOpen] = useState(false);
    const [isWasteModalOpen, setIsWasteModalOpen] = useState(false);

    return (
        <div className="flex flex-col min-h-screen">
            <Hero />

            <section id="assistant">
                <FarmingForm
                    formData={formData}
                    setFormData={setFormData}
                    recommendations={recommendations}
                    setRecommendations={setRecommendations}
                />
            </section>

            {/* Features Section */}
            <section id="features" className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                            {t('features.title')}
                        </h2>
                        <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                            {t('features.subtitle')}
                        </p>
                    </div>

                    <div className="mt-10">
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                            {/* Agri Recycle */}
                            <button
                                onClick={() => {
                                    if (recommendations.length > 0) {
                                        setIsWasteModalOpen(true);
                                    } else {
                                        document.getElementById('assistant')?.scrollIntoView({ behavior: 'smooth' });
                                        alert(t('yieldPortal.noDataAlert', { defaultValue: 'Please get recommendations for your crops first!' }));
                                    }
                                }}
                                className="pt-6 group block text-left w-full"
                            >
                                <div className="flow-root bg-white rounded-lg px-6 pb-8 transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1 border border-transparent group-hover:border-green-100">
                                    <div className="-mt-6">
                                        <div className="inline-flex items-center justify-center p-3 bg-green-500 rounded-md shadow-lg transition-transform duration-300 group-hover:scale-110">
                                            <Sprout className="h-6 w-6 text-white" />
                                        </div>
                                        <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight group-hover:text-green-600">{t('features.crop')}</h3>
                                        <p className="mt-5 text-base text-gray-500">
                                            {t('features.cropDesc')}
                                        </p>
                                    </div>
                                </div>
                            </button>

                            {/* Water Management */}
                            <button
                                onClick={() => setIsWaterModalOpen(true)}
                                className="pt-6 group block text-left"
                            >
                                <div className="flow-root bg-white rounded-lg px-6 pb-8 transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1 border border-transparent group-hover:border-blue-100">
                                    <div className="-mt-6">
                                        <div className="inline-flex items-center justify-center p-3 bg-blue-500 rounded-md shadow-lg transition-transform duration-300 group-hover:scale-110">
                                            <CloudRain className="h-6 w-6 text-white" />
                                        </div>
                                        <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight group-hover:text-blue-600">{t('features.water')}</h3>
                                        <p className="mt-5 text-base text-gray-500">
                                            {t('features.waterDesc')}
                                        </p>
                                    </div>
                                </div>
                            </button>

                            {/* Disease Remedies */}
                            <button
                                onClick={() => setIsDiseaseModalOpen(true)}
                                className="pt-6 group block text-left"
                            >
                                <div className="flow-root bg-white rounded-lg px-6 pb-8 transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1 border border-transparent group-hover:border-emerald-100">
                                    <div className="-mt-6">
                                        <div className="inline-flex items-center justify-center p-3 bg-emerald-500 rounded-md shadow-lg transition-transform duration-300 group-hover:scale-110">
                                            <Sun className="h-6 w-6 text-white" />
                                        </div>
                                        <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight group-hover:text-emerald-600">{t('features.disease')}</h3>
                                        <p className="mt-5 text-base text-gray-500">
                                            {t('features.diseaseDesc')}
                                        </p>
                                    </div>
                                </div>
                            </button>

                            {/* Yield Estimates */}
                            <button
                                onClick={() => {
                                    if (recommendations.length > 0) {
                                        setIsYieldPortalOpen(true);
                                    } else {
                                        document.getElementById('assistant')?.scrollIntoView({ behavior: 'smooth' });
                                        alert(t('yieldPortal.noDataAlert', { defaultValue: 'Please get recommendations for your crops first!' }));
                                    }
                                }}
                                className="pt-6 group block text-left w-full"
                            >
                                <div className="flow-root bg-white rounded-lg px-6 pb-8 transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1 border border-transparent group-hover:border-green-100">
                                    <div className="-mt-6">
                                        <div className="inline-flex items-center justify-center p-3 bg-green-500 rounded-md shadow-lg transition-transform duration-300 group-hover:scale-110">
                                            <TrendingUp className="h-6 w-6 text-white" />
                                        </div>
                                        <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight group-hover:text-green-600">{t('features.yield')}</h3>
                                        <p className="mt-5 text-base text-gray-500">
                                            {t('features.yieldDesc')}
                                        </p>
                                    </div>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <WaterManagementModal
                isOpen={isWaterModalOpen}
                onClose={() => setIsWaterModalOpen(false)}
                recommendations={recommendations}
                formData={formData}
            />
            <DiseaseDiagnosisModal
                isOpen={isDiseaseModalOpen}
                onClose={() => setIsDiseaseModalOpen(false)}
                recommendations={recommendations}
            />
            <YieldPortalModal
                isOpen={isYieldPortalOpen}
                onClose={() => setIsYieldPortalOpen(false)}
                crop={recommendations[0]}
                landSize={formData.landSize}
                farmingType={formData.farmingType}
                season={formData.season}
                state={formData.state}
                soilType={formData.soilType}
            />
            <WasteToWealthModal
                isOpen={isWasteModalOpen}
                onClose={() => setIsWasteModalOpen(false)}
                crop={recommendations[0]}
                landSize={formData.landSize}
                farmingType={formData.farmingType}
            />
        </div>
    );
}
