import { CheckCircle, Volume2, Clock, Banknote, Droplets, Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function RecommendationCard({ recommendation }) {
    const { t, i18n } = useTranslation();

    if (!recommendation) return null;

    const speak = () => {
        const text = `
            ${t('recommendation.crop')}: ${recommendation.crop}. 
            ${t('recommendation.why')}: ${recommendation.explanation}. 
            ${t('recommendation.fertilizer')}: ${recommendation.fertilizer}.
            ${t('recommendation.yield')}: ${recommendation.yield}.
            ${t('recommendation.duration')}: ${recommendation.duration}.
            ${t('recommendation.cost')}: ${recommendation.cost}.
        `;
        const utterance = new SpeechSynthesisUtterance(text);

        // Map locale to TTS voice if possible
        const langMap = {
            'en': 'en-IN',
            'hi': 'hi-IN',
            'ta': 'ta-IN',
            'te': 'te-IN',
            'mr': 'mr-IN',
            'gu': 'gu-IN',
            'kn': 'kn-IN',
            'ml': 'ml-IN'
        };
        utterance.lang = langMap[i18n.language] || i18n.language;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
    };

    return (
        <div className="bg-white shadow overflow-hidden sm:rounded-lg mt-6 border border-green-100">
            <div className="px-4 py-5 sm:px-6 bg-green-50 flex justify-between items-center">
                <div>
                    <h3 className="text-lg leading-6 font-medium text-green-900">
                        {t('recommendation.title')}
                    </h3>
                    <p className="mt-1 max-w-2xl text-sm text-green-700">
                        {t('recommendation.subtitle')}
                    </p>
                </div>
                <button
                    onClick={speak}
                    className="p-2 rounded-full bg-green-100 text-green-700 hover:bg-green-200 transition-colors shadow-sm border border-green-200"
                    title="Read Recommendation"
                >
                    <Volume2 className="h-5 w-5" />
                </button>
            </div>
            <div className="border-t border-gray-200">
                <dl>
                    {/* Crop Name */}
                    <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500 flex items-center gap-2">
                            <Info className="h-4 w-4 text-green-600" />
                            {t('recommendation.crop')}
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2 font-bold text-lg text-green-700">
                            {recommendation.crop}
                        </dd>
                    </div>

                    {/* Explanation/Why */}
                    <div className="bg-green-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500">{t('recommendation.why')}</dt>
                        <dd className="mt-1 text-sm text-gray-800 sm:mt-0 sm:col-span-2 italic">
                            {recommendation.explanation}
                            {recommendation.weatherAdvice && (
                                <span className="block mt-1 font-medium text-amber-700">
                                    {recommendation.weatherAdvice}
                                </span>
                            )}
                        </dd>
                    </div>

                    {/* Fertilizer */}
                    <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500 flex items-center gap-2">
                            <span className="text-green-600 font-bold">NPK</span>
                            {t('recommendation.fertilizer')}
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                            {recommendation.fertilizer}
                        </dd>
                    </div>

                    {/* Water Output */}
                    <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500 flex items-center gap-2">
                            <Droplets className="h-4 w-4 text-blue-500" />
                            {t('recommendation.water')}
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2 capitalize">
                            {recommendation.water}
                        </dd>
                    </div>

                    {/* Duration */}
                    <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500 flex items-center gap-2">
                            <Clock className="h-4 w-4 text-amber-500" />
                            {t('recommendation.duration')}
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                            {recommendation.duration}
                        </dd>
                    </div>

                    {/* Yield */}
                    <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500 flex items-center gap-2">
                            {t('recommendation.yield')}
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2 font-semibold">
                            {recommendation.yield}
                        </dd>
                    </div>

                    {/* Cost */}
                    <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500 flex items-center gap-2">
                            <Banknote className="h-4 w-4 text-green-600" />
                            {t('recommendation.cost')}
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2 font-mono font-bold text-green-600">
                            {recommendation.cost}
                        </dd>
                    </div>
                </dl>
            </div>
        </div>
    );
}
