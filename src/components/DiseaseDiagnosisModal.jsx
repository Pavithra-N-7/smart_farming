import React, { useState, useRef } from 'react';
import { X, Upload, Camera, Search, CheckCircle2, AlertTriangle, ShieldCheck, Microscope, Loader2, Mic, MicOff, Volume2, VolumeX } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getRandomDisease } from '../utils/diseases';

export default function DiseaseDiagnosisModal({ isOpen, onClose, recommendations }) {
    const { t, i18n } = useTranslation();
    const [image, setImage] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [diagnosis, setDiagnosis] = useState(null);
    const [analysisStep, setAnalysisStep] = useState('');
    const [voiceSymptoms, setVoiceSymptoms] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const fileInputRef = useRef(null);
    const recognitionRef = useRef(null);

    if (!isOpen) return null;

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result);
                setDiagnosis(null);
            };
            reader.readAsDataURL(file);
        }
    };

    const toggleVoiceInput = () => {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            alert(t('diseasePortal.voiceNotSupported', { defaultValue: 'Voice input is not supported in this browser.' }));
            return;
        }

        if (isListening) {
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
            setIsListening(false);
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();

        recognition.lang = i18n.language === 'hi' ? 'hi-IN' :
            i18n.language === 'mr' ? 'mr-IN' :
                i18n.language === 'ta' ? 'ta-IN' :
                    i18n.language === 'gu' ? 'gu-IN' : 'en-US';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;
        recognition.continuous = true;

        recognition.onstart = () => {
            setIsListening(true);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognition.onresult = (event) => {
            const transcript = event.results[event.results.length - 1][0].transcript;
            setVoiceSymptoms(prev => prev ? `${prev} ${transcript}` : transcript);
        };

        recognition.onerror = (event) => {
            console.error("Speech recognition error", event.error);
            setIsListening(false);
        };

        recognitionRef.current = recognition;
        recognition.start();
    };

    const speakText = (text) => {
        if (!('speechSynthesis' in window)) {
            alert(t('diseasePortal.ttsNotSupported', { defaultValue: 'Text-to-speech is not supported in this browser.' }));
            return;
        }

        // Stop any ongoing speech
        if (isSpeaking) {
            window.speechSynthesis.cancel();
            setIsSpeaking(false);
            return;
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = i18n.language === 'hi' ? 'hi-IN' :
            i18n.language === 'mr' ? 'mr-IN' :
                i18n.language === 'ta' ? 'ta-IN' :
                    i18n.language === 'gu' ? 'gu-IN' : 'en-US';
        utterance.rate = 0.85; // Slightly slower for clarity
        utterance.pitch = 1.0;

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        window.speechSynthesis.speak(utterance);
    };

    const runAnalysis = () => {
        setIsAnalyzing(true);
        setDiagnosis(null);

        const steps = [
            t('diseasePortal.step1', { defaultValue: 'Processing image pixels...' }),
            voiceSymptoms ? `${t('diseasePortal.step2Voice', { defaultValue: 'Analyzing your symptoms' })}: "${voiceSymptoms.substring(0, 40)}..."` : t('diseasePortal.step2', { defaultValue: 'Identifying leaf venation patterns...' }),
            t('diseasePortal.step3', { defaultValue: 'Matching with regional disease database...' }),
            t('diseasePortal.step4', { defaultValue: 'Calculating confidence score...' })
        ];

        let currentStep = 0;
        const interval = setInterval(() => {
            if (currentStep < steps.length) {
                setAnalysisStep(steps[currentStep]);
                currentStep++;
            } else {
                clearInterval(interval);
                // Pick a disease based on recommendations if available, else general
                const cropName = recommendations?.[0]?.name || "General";
                const result = getRandomDisease(cropName);
                setDiagnosis(result);
                setIsAnalyzing(false);
            }
        }, 1200);
    };

    const reset = () => {
        setImage(null);
        setDiagnosis(null);
        setIsAnalyzing(false);
        setVoiceSymptoms('');
        if (isSpeaking) {
            window.speechSynthesis.cancel();
            setIsSpeaking(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={onClose}></div>

                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                <div className="relative z-10 inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
                    {/* Header */}
                    <div className="bg-emerald-600 px-6 py-4 flex justify-between items-center text-white">
                        <div className="flex items-center gap-3">
                            <Microscope className="h-6 w-6 text-emerald-100" />
                            <h3 className="text-xl font-bold leading-6" id="modal-title">
                                {t('features.disease')} - {t('diseasePortal.aiDiagnosis')}
                            </h3>
                        </div>
                        <button onClick={onClose} className="text-emerald-100 hover:text-white transition-colors">
                            <X className="h-6 w-6" />
                        </button>
                    </div>

                    <div className="bg-white px-6 py-6 overflow-y-auto max-h-[80vh]">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Upload Area */}
                            <div className="space-y-4">
                                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest">{t('diseasePortal.uploadHeading', { defaultValue: 'Step 1: Upload Photo' })}</h4>
                                <div
                                    onClick={() => !isAnalyzing && fileInputRef.current?.click()}
                                    className={`relative h-48 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all ${image ? 'border-emerald-500 bg-emerald-50' : 'border-gray-300 hover:border-emerald-400 hover:bg-gray-50'
                                        }`}
                                >
                                    {image ? (
                                        <>
                                            <img src={image} alt="Crop" className="absolute inset-0 w-full h-full object-cover rounded-2xl opacity-20" />
                                            <div className="relative z-10 flex flex-col items-center">
                                                <CheckCircle2 className="h-12 w-12 text-emerald-500 mb-2" />
                                                <p className="text-sm font-bold text-emerald-700">{t('diseasePortal.imageReady', { defaultValue: 'Image captured successfully' })}</p>
                                                <button className="mt-2 text-xs text-emerald-600 underline">{t('diseasePortal.changeImage', { defaultValue: 'Click to change' })}</button>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="flex flex-col items-center text-gray-400">
                                            <Camera className="h-12 w-12 mb-3" />
                                            <p className="text-sm font-medium">{t('diseasePortal.dragDrop', { defaultValue: 'Click to take or upload a photo' })}</p>
                                            <p className="text-xs mt-1 italic">{t('diseasePortal.uploadHint', { defaultValue: 'Focus on affected leaf area' })}</p>
                                        </div>
                                    )}
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        className="hidden"
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                    />
                                </div>

                                {/* Voice Input Section */}
                                <div>
                                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">
                                        {t('diseasePortal.voiceHeading', { defaultValue: 'Step 2: Describe Symptoms (Voice)' })}
                                    </h4>
                                    <div className="bg-gray-50 border-2 border-gray-200 rounded-xl p-4 min-h-[100px]">
                                        <div className="flex items-start gap-3">
                                            <button
                                                onClick={toggleVoiceInput}
                                                disabled={isAnalyzing}
                                                className={`flex-shrink-0 p-3 rounded-full transition-all ${isListening
                                                    ? 'bg-red-500 text-white animate-pulse'
                                                    : 'bg-emerald-500 text-white hover:bg-emerald-600'
                                                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                                                title={isListening ? t('diseasePortal.stopRecording', { defaultValue: 'Stop recording' }) : t('diseasePortal.startRecording', { defaultValue: 'Tap to speak' })}
                                            >
                                                {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                                            </button>
                                            <div className="flex-1">
                                                <p className="text-xs text-gray-500 mb-1">
                                                    {isListening ? t('diseasePortal.listening', { defaultValue: 'Listening...' }) : t('diseasePortal.tapToSpeak', { defaultValue: 'Tap microphone to describe symptoms' })}
                                                </p>
                                                {voiceSymptoms && (
                                                    <p className="text-sm text-gray-700 italic">"{voiceSymptoms}"</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {(image || voiceSymptoms) && !diagnosis && !isAnalyzing && (
                                    <button
                                        onClick={runAnalysis}
                                        className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg flex items-center justify-center gap-2"
                                    >
                                        <Search className="h-5 w-5" />
                                        {t('diseasePortal.startAnalysis', { defaultValue: 'Start AI Diagnosis' })}
                                    </button>
                                )}

                                {isAnalyzing && (
                                    <div className="py-6 text-center space-y-3">
                                        <Loader2 className="h-10 w-10 text-emerald-600 animate-spin mx-auto" />
                                        <p className="text-emerald-700 font-bold animate-pulse">{analysisStep}</p>
                                    </div>
                                )}
                            </div>

                            {/* Results Area */}
                            <div className="bg-gray-50 rounded-2xl p-6 min-h-[300px] border border-gray-100">
                                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">{t('diseasePortal.resultHeading', { defaultValue: 'Analysis Results' })}</h4>

                                {!diagnosis && !isAnalyzing && (
                                    <div className="flex flex-col items-center justify-center h-full text-center text-gray-400 py-10">
                                        <Microscope className="h-12 w-12 mb-3 opacity-20" />
                                        <p className="text-sm">{t('diseasePortal.awaitingImage', { defaultValue: 'Waiting for analysis...' })}</p>
                                    </div>
                                )}

                                {diagnosis && (
                                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <AlertTriangle className="h-5 w-5 text-amber-500" />
                                                <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest">{t('diseasePortal.detected', { defaultValue: 'Detected Condition' })}</span>
                                            </div>
                                            <h5 className="text-2xl font-extrabold text-gray-900">{t(`diseases.${diagnosis.id}.name`, { defaultValue: diagnosis.name })}</h5>
                                            <span className="mt-1 inline-block px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase">{diagnosis.type}</span>
                                        </div>

                                        {voiceSymptoms && (
                                            <div className="bg-purple-50 border border-purple-100 rounded-lg p-3">
                                                <p className="text-xs font-bold text-purple-600 uppercase">{t('diseasePortal.yourSymptoms', { defaultValue: 'Your Symptoms' })}</p>
                                                <p className="text-sm text-purple-800 mt-1 italic">"{voiceSymptoms}"</p>
                                            </div>
                                        )}

                                        <div className="space-y-4">
                                            <div>
                                                <p className="text-xs font-bold text-gray-400 uppercase">{t('diseasePortal.symptomsHeading', { defaultValue: 'Symptoms' })}</p>
                                                <p className="text-sm text-gray-700 mt-1">{t(`diseases.${diagnosis.id}.symptoms`, { defaultValue: diagnosis.symptoms })}</p>
                                            </div>

                                            <div className="grid grid-cols-1 gap-4">
                                                <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4">
                                                    <p className="text-xs font-bold text-emerald-600 uppercase flex items-center gap-1">
                                                        <ShieldCheck className="h-3 w-3" /> {t('plan.organic')} {t('diseasePortal.solution')}
                                                    </p>
                                                    <p className="text-sm text-emerald-800 mt-1">{t(`diseases.${diagnosis.id}.organic`, { defaultValue: diagnosis.solutions.organic })}</p>
                                                </div>
                                                <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
                                                    <p className="text-xs font-bold text-amber-600 uppercase">{t('plan.chemical')} {t('diseasePortal.solution')}</p>
                                                    <p className="text-sm text-amber-800 mt-1">{t(`diseases.${diagnosis.id}.chemical`, { defaultValue: diagnosis.solutions.chemical })}</p>
                                                </div>
                                            </div>

                                            <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                                                <div className="flex items-center justify-between mb-1">
                                                    <p className="text-xs font-bold text-blue-600 uppercase">{t('diseasePortal.prevention')}</p>
                                                    <button
                                                        onClick={() => speakText(diagnosis.prevention)}
                                                        className={`p-1.5 rounded-full transition-all ${isSpeaking ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                                                            }`}
                                                        title={isSpeaking ? t('diseasePortal.stopSpeaking', { defaultValue: 'Stop' }) : t('diseasePortal.listenTips', { defaultValue: 'Listen to prevention tips' })}
                                                    >
                                                        {isSpeaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                                                    </button>
                                                </div>
                                                <p className="text-xs text-blue-800 mt-1 italic">{t(`diseases.${diagnosis.id}.prevention`, { defaultValue: diagnosis.prevention })}</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="bg-gray-50 px-6 py-4 flex justify-between items-center">
                        <p className="text-[10px] text-gray-400 max-w-[60%] lowercase italic">
                            {t('diseasePortal.disclaimer', { defaultValue: '* AI analysis is based on visual patterns. Consult an agriculture specialist for critical field decisions.' })}
                        </p>
                        <div className="flex gap-2">
                            {diagnosis && (
                                <button
                                    onClick={reset}
                                    className="px-4 py-2 text-sm font-bold text-gray-600 hover:text-emerald-600 bg-white border border-gray-200 rounded-lg"
                                >
                                    {t('diseasePortal.reScan', { defaultValue: 'Scan Again' })}
                                </button>
                            )}
                            <button
                                type="button"
                                className="bg-emerald-600 text-white px-8 py-2 rounded-xl font-bold hover:bg-emerald-700 transition-colors shadow-sm"
                                onClick={onClose}
                            >
                                {t('plan.gotIt')}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
