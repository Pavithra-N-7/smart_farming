import React from 'react';
import { Sprout, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Header() {
    const { t, i18n } = useTranslation();

    const changeLanguage = (e) => {
        i18n.changeLanguage(e.target.value);
    };

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center gap-2">
                        <Sprout className="h-8 w-8 text-green-600" />
                        <span className="text-xl font-bold text-gray-900">{t('appTitle')}</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <nav className="hidden md:flex space-x-8">
                            <a href="/" className="text-gray-700 hover:text-green-600 transition-colors">{t('nav.home')}</a>
                            <a href="#features" className="text-gray-700 hover:text-green-600 transition-colors">{t('nav.features')}</a>
                            <a href="#assistant" className="text-green-600 font-medium hover:text-green-700 transition-colors">{t('nav.getKey')}</a>
                        </nav>
                        <div className="flex items-center space-x-1 bg-gray-100 rounded-md px-2 py-1">
                            <Globe className="h-4 w-4 text-gray-500" />
                            <select
                                onChange={changeLanguage}
                                value={i18n.language}
                                className="bg-transparent text-sm text-gray-700 focus:outline-none cursor-pointer"
                            >
                                <option value="en">English</option>
                                <option value="hi">हिंदी</option>
                                <option value="mr">मराठी</option>
                                <option value="gu">ગુજરાતી</option>
                                <option value="ta">தமிழ்</option>
                                <option value="te">తెలుగు</option>
                                <option value="kn">ಕನ್ನಡ</option>
                                <option value="ml">മലയാളം</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
