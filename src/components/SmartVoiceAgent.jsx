import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Check, AlertCircle } from 'lucide-react';
import { voiceKeywords, stateMap } from '../utils/voiceKeywords';

import { useTranslation } from 'react-i18next';

const SmartVoiceAgent = ({ onVoiceData, lang = 'en' }) => {
    const { t } = useTranslation();
    // Map 2-letter codes to full locales for Web Speech API
    const languageMap = {
        'en': 'en-US',
        'hi': 'hi-IN',
        'mr': 'mr-IN',
        'gu': 'gu-IN',
        'ta': 'ta-IN',
        'te': 'te-IN',
        'kn': 'kn-IN',
        'ml': 'ml-IN'
    };

    const recognitionLang = languageMap[lang] || lang;
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [status, setStatus] = useState('idle'); // idle, listening, processing, success, error
    const [errorMessage, setErrorMessage] = useState('');
    const [parsingData, setParsingData] = useState({ states: [] });
    const recognitionRef = useRef(null);

    // Fetch parsing dictionary on mount
    useEffect(() => {
        fetch('http://localhost:5000/api/voice-context') // New endpoint for names only
            .then(res => res.json())
            .then(data => setParsingData(data))
            .catch(err => console.error("Error fetching voice context:", err));
    }, []);

    // --- TTS Logic ---
    const speak = (text) => {
        if (!window.speechSynthesis) return;
        // Cancel any ongoing speech
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = recognitionLang;
        utterance.rate = 1.0;
        window.speechSynthesis.speak(utterance);
    };

    // --- Natural Language Parsing Logic ---
    const parseTranscript = (text) => {
        const lowerText = text.toLowerCase().replace(/[₹,]/g, '');
        const extractedData = {};
        const langKeywords = voiceKeywords[lang] || voiceKeywords["en"];

        if (!parsingData.states) return extractedData;

        // 1. Detect State (Explicit & Localized)
        let foundState = parsingData.states.find(s => lowerText.includes(s.name.toLowerCase()));

        // If not found by English name, check localized stateMap
        if (!foundState && stateMap[lang]) {
            const matchedKey = Object.entries(stateMap[lang]).find(([engName, localNames]) =>
                localNames.some(ln => lowerText.includes(ln.toLowerCase()))
            );
            if (matchedKey) {
                foundState = parsingData.states.find(s => s.name === matchedKey[0]);
            }
        }

        // 2. Detect District
        const checkDistrict = (d) => {
            const dName = typeof d === 'string' ? d : d.name;
            if (lowerText.includes(dName.toLowerCase())) return true;
            if (typeof d !== 'string' && d.local_names && d.local_names[lang]) {
                return d.local_names[lang].some(ln => lowerText.includes(ln.toLowerCase()));
            }
            return false;
        };

        let foundDistrict = null;
        if (foundState) {
            foundDistrict = foundState.districts.find(checkDistrict);
        } else {
            // Global search for district if state not explicitly mentioned
            for (const state of parsingData.states) {
                const dMatch = state.districts.find(checkDistrict);
                if (dMatch) {
                    foundDistrict = dMatch;
                    foundState = state; // Auto-detect state from district
                    break;
                }
            }
        }

        if (foundState) extractedData.state = foundState.name;
        if (foundDistrict) extractedData.district = typeof foundDistrict === 'string' ? foundDistrict : foundDistrict.name;

        // 3. Detect Season
        Object.entries(langKeywords.season).forEach(([key, values]) => {
            if (values.some(v => lowerText.includes(v.toLowerCase()))) {
                extractedData.season = key;
            }
        });

        // 4. Detect Soil Type
        Object.entries(langKeywords.soilType).forEach(([key, values]) => {
            if (values.some(v => lowerText.includes(v.toLowerCase()))) {
                extractedData.soilType = key;
            }
        });

        // 5. Detect Water Source
        Object.entries(langKeywords.waterSource).forEach(([key, values]) => {
            if (values.some(v => lowerText.includes(v.toLowerCase()))) {
                extractedData.waterSource = key;
            }
        });

        // 6. Detect Budget & Units
        const numberRegex = /(\d+(?:\.\d+)?)/g;
        let match;
        while ((match = numberRegex.exec(lowerText)) !== null) {
            const num = parseFloat(match[1]);
            const nextPart = lowerText.substring(match.index + match[0].length).trim();
            const prevPart = lowerText.substring(0, match.index).trim();

            // Check for units after or before the number
            if (langKeywords.units.lakh.some(u => nextPart.includes(u) || prevPart.endsWith(u))) {
                extractedData.budget = (num * 100000).toString();
            } else if (langKeywords.units.acre.some(u => nextPart.includes(u) || prevPart.endsWith(u)) ||
                langKeywords.units.hectare.some(u => nextPart.includes(u) || prevPart.endsWith(u))) {
                extractedData.landSize = num.toString();
            } else if (nextPart.includes('rupees') || nextPart.includes('rs') || nextPart.includes('budget') || nextPart.includes('బడ్జెట్') || nextPart.includes('பட்ஜெட்')) {
                extractedData.budget = num.toString();
            }
        }

        // 7. Command Detection
        if (langKeywords.commands.submit.some(v => lowerText.includes(v.toLowerCase()))) {
            extractedData._submit = true;
        }

        return extractedData;
    };

    const toggleListening = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert(t('voice.notSupported'));
            return;
        }

        if (isListening) {
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
            setIsListening(false);
            return;
        }

        const recognition = new SpeechRecognition();
        recognitionRef.current = recognition;

        recognition.lang = recognitionLang;
        recognition.interimResults = false;
        recognition.continuous = true;

        recognition.onstart = () => {
            setIsListening(true);
            setStatus('listening');
            setErrorMessage('');
            setTranscript('');
        };

        recognition.onend = () => {
            setIsListening(false);
            if (status === 'listening') setStatus('processing');
        };

        recognition.onresult = (event) => {
            const currentText = event.results[event.results.length - 1][0].transcript;

            setTranscript(prev => {
                const newTranscript = prev ? prev + ' ' + currentText : currentText;

                // Process on the fly to give feedback, but keep listening
                const data = parseTranscript(newTranscript);
                if (Object.keys(data).length > 0) {
                    onVoiceData(data);
                    setStatus('success');

                    // Voice feedback for key updates
                    if (data.state && !data.district) speak(`${t('voice.selected')} ${data.state}`);
                    if (data.district) speak(`${t('voice.selected')} ${data.district} ${t('voice.in')} ${data.state}`);
                    if (data._submit) speak(t('voice.analyzing'));
                }
                return newTranscript;
            });
        };

        recognition.onerror = (event) => {
            console.error("Speech Error:", event.error);
            // Ignore 'no-speech' in continuous mode often
            if (event.error === 'no-speech') return;

            let msg = t('voice.errorGeneric');
            if (event.error === 'not-allowed') msg = t('voice.errorMic');
            if (event.error === 'network') msg = t('voice.errorNetwork');

            setErrorMessage(msg);
            setStatus('error');
            setIsListening(false);
        };

        try {
            recognition.start();
        } catch (e) {
            console.error("Recognition start error", e);
        }
    };

    return (
        <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-2">
            {/* Status Message Bubble */}
            {(status !== 'idle' || transcript) && (
                <div className={`bg-white p-3 rounded-lg shadow-lg mb-2 max-w-xs transition-opacity duration-300 ${status === 'idle' && !transcript ? 'opacity-0' : 'opacity-100'}`}>
                    {status === 'listening' && <p className="text-gray-600 italic">{t('voice.listening')}</p>}
                    {status === 'processing' && <p className="text-blue-600">{t('voice.processing')}</p>}
                    {status === 'success' && (
                        <div className="flex items-center text-green-600">
                            <Check className="h-4 w-4 mr-1" />
                            <span>{t('voice.success')}</span>
                        </div>
                    )}
                    {status === 'error' && (
                        <div className="flex items-center text-red-500">
                            <AlertCircle className="h-4 w-4 mr-1" />
                            <span>{errorMessage || t('voice.error')}</span>
                        </div>
                    )}
                    {transcript && <p className="text-xs text-gray-400 mt-1 border-t pt-1">"{transcript}"</p>}
                </div>
            )}

            {/* Main FAB */}
            <button
                onClick={toggleListening}
                className={`p-4 rounded-full shadow-2xl transition-all transform hover:scale-105 ${isListening
                    ? 'bg-red-500 text-white animate-pulse ring-4 ring-red-200'
                    : 'bg-green-600 text-white hover:bg-green-700'
                    }`}
                title="Smart Voice Assistant"
            >
                {isListening ? <MicOff className="h-8 w-8" /> : <Mic className="h-8 w-8" />}
            </button>
        </div>
    );
};

export default SmartVoiceAgent;
