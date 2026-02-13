import React, { useState, useEffect } from 'react';
import { Search, MapPin, Droplets, Banknote, Sprout, Globe, Sun, Mic } from 'lucide-react';
import RecommendationPanel from './RecommendationPanel';
import VoiceInput from './VoiceInput';
import SmartVoiceAgent from './SmartVoiceAgent';
import WeatherWidget from './WeatherWidget';
import { useTranslation } from 'react-i18next';
import { getSeason } from '../utils/season';
import * as locationData from '../utils/locationData';
import { stateMap } from '../utils/voiceKeywords';

export default function FarmingForm({ formData, setFormData, recommendations, setRecommendations }) {
    const { t, i18n } = useTranslation();

    const [states, setStates] = useState([]);
    const [availableDistricts, setAvailableDistricts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [weatherData, setWeatherData] = useState(null);

    const [districtCoords, setDistrictCoords] = useState({ lat: null, long: null });
    const [voiceUpdatedFields, setVoiceUpdatedFields] = useState({});

    // Fetch states on mount
    useEffect(() => {
        fetch('http://127.0.0.1:5000/api/states')
            .then(res => {
                if (!res.ok) throw new Error(`States fetch failed: ${res.status}`);
                const contentType = res.headers.get("content-type");
                if (!contentType || !contentType.includes("application/json")) {
                    return res.text().then(text => {
                        console.error("Expected JSON but got:", text.substring(0, 100));
                        throw new TypeError("Received non-JSON response from server. Check if the correct backend is running.");
                    });
                }
                return res.json();
            })
            .then(data => {
                console.log("Fetched states:", data);
                if (data && data.length > 0) {
                    setStates(data);
                } else {
                    setStates(locationData.getStates());
                }
            })
            .catch(err => {
                console.error("Error fetching states:", err);
                setStates(locationData.getStates());
            });

        const savedData = localStorage.getItem('farmingFormData');
        if (savedData) {
            const parsed = JSON.parse(savedData);
            setFormData(prev => ({ ...prev, ...parsed }));

            if (parsed.state) {
                fetch(`http://127.0.0.1:5000/api/districts/${parsed.state}`)
                    .then(res => {
                        if (!res.ok) throw new Error(`Districts fetch failed: ${res.status}`);
                        return res.json();
                    })
                    .then(districts => {
                        const sortedDistricts = [...(districts || [])].sort((a, b) => {
                            const nameA = typeof a === 'string' ? a : a.name;
                            const nameB = typeof b === 'string' ? b : b.name;
                            return nameA.localeCompare(nameB);
                        });
                        setAvailableDistricts(sortedDistricts);
                        // Trigger side effects for District -> Weather
                        if (parsed.district) {
                            const districtObj = sortedDistricts.find(d =>
                                (typeof d === 'string' ? d : d.name) === parsed.district
                            );
                            if (districtObj && typeof districtObj !== 'string') {
                                setDistrictCoords({ lat: districtObj.lat, long: districtObj.long });
                            }
                        }
                    })
                    .catch(err => {
                        console.error("Initial districts fetch error:", err);
                        const fallbackDistricts = locationData.getDistricts(parsed.state);
                        const sortedFallback = [...fallbackDistricts].sort((a, b) => {
                            const nameA = typeof a === 'string' ? a : a.name;
                            const nameB = typeof b === 'string' ? b : b.name;
                            return nameA.localeCompare(nameB);
                        });
                        setAvailableDistricts(sortedFallback);
                        if (parsed.district) {
                            const districtObj = sortedFallback.find(d =>
                                (typeof d === 'string' ? d : d.name) === parsed.district
                            );
                            if (districtObj && typeof districtObj !== 'string') {
                                setDistrictCoords({ lat: districtObj.lat, long: districtObj.long });
                            }
                        }
                    });
            }
        }
    }, []);

    // Save data on change
    useEffect(() => {
        localStorage.setItem('farmingFormData', JSON.stringify(formData));
    }, [formData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear voice highlight on manual change
        if (voiceUpdatedFields[name]) {
            setVoiceUpdatedFields(prev => ({ ...prev, [name]: false }));
        }

        if (name === 'district') {
            updateDistrictCoords(value);
        }
    };

    const handleStateChange = (e) => {
        const stateName = e.target.value;
        setFormData(prev => ({ ...prev, state: stateName, district: '' }));
        setDistrictCoords({ lat: null, long: null });
        setWeatherData(null);

        if (stateName) {
            fetch(`http://127.0.0.1:5000/api/districts/${stateName}`)
                .then(res => {
                    if (!res.ok) throw new Error(`Districts fetch failed: ${res.status}`);
                    const contentType = res.headers.get("content-type");
                    if (!contentType || !contentType.includes("application/json")) {
                        throw new TypeError("Received non-JSON response for districts.");
                    }
                    return res.json();
                })
                .then(data => {
                    console.log(`Fetched districts for ${stateName}:`, data);
                    const sortedDistricts = [...(data || [])].sort((a, b) => {
                        const nameA = typeof a === 'string' ? a : a.name;
                        const nameB = typeof b === 'string' ? b : b.name;
                        return nameA.localeCompare(nameB);
                    });
                    setAvailableDistricts(sortedDistricts);
                })
                .catch(err => {
                    console.error("Error fetching districts:", err);
                    const fallbackDistricts = locationData.getDistricts(stateName);
                    const sortedFallback = [...fallbackDistricts].sort((a, b) => {
                        const nameA = typeof a === 'string' ? a : a.name;
                        const nameB = typeof b === 'string' ? b : b.name;
                        return nameA.localeCompare(nameB);
                    });
                    setAvailableDistricts(sortedFallback);
                });
        } else {
            setAvailableDistricts([]);
        }
    };

    const updateDistrictCoords = (districtName) => {
        const districtObj = availableDistricts.find(d =>
            (typeof d === 'string' ? d : d.name) === districtName
        );
        if (districtObj && typeof districtObj !== 'string') {
            setDistrictCoords({ lat: districtObj.lat, long: districtObj.long });
        }
    };

    // Voice Agent Handler
    const handleSmartVoiceData = (data) => {
        const { _submit, ...cleanData } = data;

        setFormData(prev => {
            const updated = { ...prev, ...cleanData };
            // Ensure district is cleared if state changes and but district is not provided in voice
            if (cleanData.state && !cleanData.district) {
                updated.district = '';
            }
            return updated;
        });

        // Track which fields were updated by voice for highlighting
        const updatedFields = {};
        Object.keys(cleanData).forEach(key => {
            updatedFields[key] = true;
        });
        setVoiceUpdatedFields(prev => ({ ...prev, ...updatedFields }));

        // Clear highlights after 3 seconds
        setTimeout(() => {
            setVoiceUpdatedFields(prev => {
                const cleared = { ...prev };
                Object.keys(updatedFields).forEach(key => cleared[key] = false);
                return cleared;
            });
        }, 3000);

        if (cleanData.state) {
            fetch(`http://127.0.0.1:5000/api/districts/${cleanData.state}`)
                .then(res => {
                    if (!res.ok) throw new Error(`Voice districts fetch failed: ${res.status}`);
                    return res.json();
                })
                .then(districts => {
                    setAvailableDistricts(districts);
                    if (cleanData.district) {
                        const districtObj = districts.find(d => (typeof d === 'string' ? d : d.name) === cleanData.district);
                        if (districtObj && typeof districtObj !== 'string') {
                            setDistrictCoords({ lat: districtObj.lat, long: districtObj.long });
                        }
                    }
                })
                .catch(err => {
                    console.error("Voice district fetch error:", err);
                    setAvailableDistricts([]);
                });
        }

        if (_submit) {
            // Need to use the merged data for submission
            setFormData(prev => {
                const finalData = { ...prev, ...cleanData };
                handleSubmit(null, finalData);
                return finalData;
            });
        }
    };

    const handleVoiceInput = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        setVoiceUpdatedFields(prev => ({ ...prev, [field]: true }));
        setTimeout(() => setVoiceUpdatedFields(prev => ({ ...prev, [field]: false })), 3000);
    };

    const handleWeatherCondition = (data) => {
        setWeatherData(data);
    };

    const handleSubmit = async (e, voiceData = null) => {
        if (e) e.preventDefault();
        setLoading(true);

        const dataToSubmit = voiceData ? { ...formData, ...voiceData } : formData;

        try {
            const response = await fetch('http://127.0.0.1:5000/api/recommend', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dataToSubmit)
            });
            const result = await response.json();

            if (response.ok) {
                let weatherAdvice = "";
                if (weatherData) {
                    if (weatherData.condition === "Rainy") weatherAdvice = t('weather.rainy');
                    if (weatherData.condition === "Clear") weatherAdvice = t('weather.clear');
                }

                // Map all crops from backend
                const processedRecs = (result.crops || []).map(crop => ({
                    ...crop,
                    weatherAdvice,
                    // Ensure farming type specific plan is selected
                    plan: crop.plans ? crop.plans[dataToSubmit.farmingType] : null
                }));

                setRecommendations(processedRecs);

                // Scroll to recommendations
                setTimeout(() => {
                    document.getElementById('recommendations-panel')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            } else {
                console.error("Backend Recommendation Error:", result.message);
            }
        } catch (err) {
            console.error("Error getting recommendation:", err);
        } finally {
            setLoading(false);
        }
    };

    const getHighlightClass = (field) => {
        return voiceUpdatedFields[field]
            ? 'ring-2 ring-green-500 ring-offset-2 transition-all duration-500 bg-green-50'
            : 'transition-all duration-500';
    };

    return (
        <section id="assistant" className="py-12 bg-white scroll-mt-16">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-extrabold text-gray-900">
                        {t('form.title')}
                    </h2>
                    <p className="mt-4 text-lg text-gray-500">
                        {t('form.subtitle')}
                    </p>

                    {/* Weather Widget */}
                    <div className="mt-6 mb-8">
                        <WeatherWidget
                            lat={districtCoords.lat}
                            long={districtCoords.long}
                            districtName={formData.district}
                            onWeatherCondition={handleWeatherCondition}
                        />
                    </div>

                    <div className="mt-4 flex justify-center items-center space-x-2">
                        <Globe className="h-5 w-5 text-gray-400" />
                        <select
                            value={i18n.language}
                            onChange={(e) => i18n.changeLanguage(e.target.value)}
                            className="form-select block w-auto pl-3 pr-10 py-1 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md border"
                        >
                            <option value="en">English</option>
                            <option value="hi">Hindi</option>
                            <option value="mr">Marathi</option>
                            <option value="gu">Gujarati</option>
                            <option value="ta">Tamil</option>
                            <option value="te">Telugu</option>
                            <option value="kn">Kannada</option>
                            <option value="ml">Malayalam</option>
                        </select>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                        {/* State Selection */}
                        <div>
                            <label htmlFor="state" className="block text-sm font-medium text-gray-700">
                                {t('form.state')}
                            </label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <MapPin className="h-5 w-5 text-gray-400" />
                                </div>
                                <select
                                    id="state"
                                    name="state"
                                    className={`mt-1 block w-full pl-10 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md border ${getHighlightClass('state')}`}
                                    value={formData.state}
                                    onChange={handleStateChange}
                                    required
                                >
                                    <option value="">{t('form.selectState') || "Select State"}</option>
                                    {states.map((stateName) => {
                                        const localName = stateMap[i18n.language]?.[stateName]?.[0];
                                        return (
                                            <option key={stateName} value={stateName}>
                                                {localName || stateName}
                                            </option>
                                        );
                                    })}
                                </select>
                            </div>
                        </div>

                        {/* District Selection */}
                        <div>
                            <label htmlFor="district" className="block text-sm font-medium text-gray-700">
                                {t('form.district')}
                            </label>
                            <div className="mt-1 relative rounded-md shadow-sm flex items-center gap-2">
                                <div className="relative flex-grow">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <MapPin className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <select
                                        id="district"
                                        name="district"
                                        className={`mt-1 block w-full pl-10 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md border ${getHighlightClass('district')}`}
                                        value={formData.district}
                                        onChange={handleChange}
                                        required
                                        disabled={!formData.state}
                                    >
                                        <option value="">{t('form.districtPlaceholder')}</option>
                                        {availableDistricts.map((d) => (
                                            <option key={typeof d === 'string' ? d : d.name} value={typeof d === 'string' ? d : d.name}>
                                                {typeof d === 'string' ? d : d.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Season Selection */}
                        <div>
                            <label htmlFor="season" className="block text-sm font-medium text-gray-700">
                                {t('form.season')}
                            </label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Sun className="h-5 w-5 text-gray-400" />
                                </div>
                                <select
                                    id="season"
                                    name="season"
                                    className={`mt-1 block w-full pl-10 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md border ${getHighlightClass('season')}`}
                                    value={formData.season}
                                    onChange={handleChange}
                                    required
                                >
                                    {formData.state === "Tamil Nadu" ? (
                                        <>
                                            <option value="Kharif">{t('form.seasonTamil1') || 'Kuruvai / Kar / Sornavari (June-Oct)'}</option>
                                            <option value="Rabi">{t('form.seasonTamil2') || 'Samba / Thaladi / Pishanam (Aug-Jan)'}</option>
                                            <option value="Zaid">{t('form.seasonTamil3') || 'Navarai / Kodai (Jan-May)'}</option>
                                        </>
                                    ) : (
                                        <>
                                            <option value="Kharif">{t('form.kharif') || 'Kharif (Monsoon)'}</option>
                                            <option value="Rabi">{t('form.rabi') || 'Rabi (Winter)'}</option>
                                            <option value="Zaid">{t('form.zaid') || 'Zaid (Summer)'}</option>
                                        </>
                                    )}
                                </select>
                            </div>
                        </div>


                        <div>
                            <label htmlFor="landSize" className="block text-sm font-medium text-gray-700">
                                {t('form.landSize')}
                            </label>
                            <div className="mt-1 relative rounded-md shadow-sm flex items-center gap-2">
                                <div className="relative flex-grow">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Sprout className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        type="number"
                                        name="landSize"
                                        id="landSize"
                                        className={`focus:ring-green-500 focus:border-green-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2 border ${getHighlightClass('landSize')}`}
                                        placeholder={t('form.landSizePlaceholder')}
                                        value={formData.landSize}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <VoiceInput onTranscript={(text) => handleVoiceInput('landSize', text)} lang={i18n.language} />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="soilType" className="block text-sm font-medium text-gray-700">
                                {t('form.soilType')}
                            </label>
                            <select
                                id="soilType"
                                name="soilType"
                                className={`mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md border ${getHighlightClass('soilType')}`}
                                value={formData.soilType}
                                onChange={handleChange}
                                required
                            >
                                <option value="">{t('form.selectSoil')}</option>
                                <option value="black">{t('form.black')}</option>
                                <option value="red">{t('form.red')}</option>
                                <option value="alluvial">{t('form.alluvial')}</option>
                                <option value="loamy">{t('form.loamy')}</option>
                                <option value="sandy">{t('form.sandy') || "Sandy"}</option> {/* Added Sandy */}
                                <option value="clay">{t('form.clay') || "Clay"}</option>   {/* Added Clay */}
                            </select>
                        </div>

                        <div>
                            <label htmlFor="waterSource" className="block text-sm font-medium text-gray-700">
                                {t('form.waterSource')}
                            </label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Droplets className="h-5 w-5 text-gray-400" />
                                </div>
                                <select
                                    id="waterSource"
                                    name="waterSource"
                                    className={`mt-1 block w-full pl-10 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md border ${getHighlightClass('waterSource')}`}
                                    value={formData.waterSource}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">{t('form.selectSource')}</option>
                                    <option value="rainfed">{t('form.rainfed')}</option>
                                    <option value="irrigation">{t('form.irrigation')}</option>
                                    <option value="canal">{t('form.canal')}</option>
                                </select>
                            </div>
                        </div>

                        <div className="sm:col-span-1">
                            <label htmlFor="budget" className="block text-sm font-medium text-gray-700">
                                {t('form.budget')}
                            </label>
                            <div className="mt-1 relative rounded-md shadow-sm flex items-center gap-2">
                                <div className="relative flex-grow">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Banknote className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        type="number"
                                        name="budget"
                                        id="budget"
                                        className={`focus:ring-green-500 focus:border-green-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2 border ${getHighlightClass('budget')}`}
                                        placeholder={t('form.budgetPlaceholder')}
                                        value={formData.budget}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <VoiceInput onTranscript={(text) => handleVoiceInput('budget', text)} lang={i18n.language} />
                            </div>
                        </div>

                        <div className="sm:col-span-1">
                            <label htmlFor="farmingType" className="block text-sm font-medium text-gray-700">
                                {t('form.farmingType') || 'Farming Type'}
                            </label>
                            <select
                                id="farmingType"
                                name="farmingType"
                                className={`mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md border ${getHighlightClass('farmingType')}`}
                                value={formData.farmingType}
                                onChange={handleChange}
                                required
                            >
                                <option value="chemical">{t('plan.chemical') || t('form.chemicalFarming') || 'Chemical Farming'}</option>
                                <option value="organic">{t('plan.organic') || t('form.organicFarming') || 'Organic Farming'}</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex justify-center mt-6">
                        <button
                            type="submit"
                            disabled={loading}
                            className={`inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 ${loading ? 'opacity-75 cursor-not-allowed' : ''}`}
                        >
                            {loading ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    {t('form.analyzing')}
                                </>
                            ) : (
                                <>
                                    <Search className="mr-2 h-5 w-5" />
                                    {t('form.getRec')}
                                </>
                            )}
                        </button>
                    </div>
                </form>

                <div id="recommendations-panel">
                    <RecommendationPanel
                        recommendations={recommendations}
                        formData={formData}
                    />
                </div>
            </div>

            <SmartVoiceAgent onVoiceData={handleSmartVoiceData} lang={i18n.language} />
        </section>
    );
}
