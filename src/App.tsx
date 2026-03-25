import { useState, useEffect } from 'react';
import { Mic, MicOff, Sparkles, History, Settings, Volume2 } from 'lucide-react';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import {
  detectEmotion,
  getEmotionColor,
  getMotivationalResponse,
  getDailyMotivation,
} from './utils/emotionDetector';
import { speakResponse } from './utils/speechSynthesis';
import { supabase, Conversation } from './lib/supabase';

interface Message {
  id: string;
  type: 'user' | 'ai';
  text: string;
  emotion?: string;
  timestamp: Date;
}

function App() {
  const [language, setLanguage] = useState<'english' | 'telugu'>('english');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [conversationHistory, setConversationHistory] = useState<Conversation[]>([]);
  const [showSettings, setShowSettings] = useState(false);
  const [useMurfAI, setUseMurfAI] = useState(false);
  const [murfApiKey, setMurfApiKey] = useState('');
  const [currentEmotion, setCurrentEmotion] = useState<string>('general');

  const {
    isListening,
    transcript,
    interimTranscript,
    isSupported,
    error: speechError,
    startListening,
    stopListening,
    resetTranscript,
  } = useSpeechRecognition(language);

  useEffect(() => {
    if (transcript && !isListening && !isProcessing) {
      handleUserMessage(transcript);
      resetTranscript();
    }
  }, [transcript, isListening]);

  useEffect(() => {
    loadConversationHistory();
  }, []);

  const loadConversationHistory = async () => {
    const { data, error } = await supabase
      .from('conversations')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);

    if (data && !error) {
      setConversationHistory(data);
    }
  };

  const handleUserMessage = async (messageText: string) => {
    setIsProcessing(true);

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      text: messageText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    const emotion = detectEmotion(messageText);
    setCurrentEmotion(emotion);

    const response = getMotivationalResponse(emotion, language);

    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: 'ai',
      text: response,
      emotion,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, aiMessage]);

    await supabase.from('conversations').insert({
      user_message: messageText,
      ai_response: response,
      detected_emotion: emotion,
      language,
    });

    await loadConversationHistory();

    try {
      await speakResponse(response, language, useMurfAI, murfApiKey);
    } catch (error) {
      console.error('Error speaking response:', error);
    }

    setIsProcessing(false);
  };

  const handleDailyMotivation = async () => {
    const motivation = getDailyMotivation(language);

    const aiMessage: Message = {
      id: Date.now().toString(),
      type: 'ai',
      text: motivation,
      emotion: 'general',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, aiMessage]);

    try {
      await speakResponse(motivation, language, useMurfAI, murfApiKey);
    } catch (error) {
      console.error('Error speaking motivation:', error);
    }
  };

  const toggleMicrophone = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  if (!isSupported) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Browser Not Supported</h2>
          <p className="text-gray-600">
            Your browser doesn't support speech recognition. Please use Chrome, Edge, or Safari.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-10 h-10 text-blue-600" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              Voice Buddy AI
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            {language === 'english'
              ? 'Your friendly AI companion for emotional support'
              : 'మీ స్నేహపూర్వక AI సహచరుడు భావోద్వేగ మద్దతు కోసం'}
          </p>

          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={() => setLanguage(language === 'english' ? 'telugu' : 'english')}
              className="px-6 py-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all"
            >
              {language === 'english' ? '🇮🇳 తెలుగు' : '🇬🇧 English'}
            </button>

            <button
              onClick={() => setShowHistory(!showHistory)}
              className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all"
            >
              <History className="w-5 h-5 text-gray-700" />
            </button>

            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all"
            >
              <Settings className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </header>

        {showSettings && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={useMurfAI}
                    onChange={(e) => setUseMurfAI(e.target.checked)}
                    className="w-5 h-5"
                  />
                  <span className="text-gray-700">Enable Murf AI Voice (requires API key)</span>
                </label>
              </div>
              {useMurfAI && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Murf AI API Key
                  </label>
                  <input
                    type="password"
                    value={murfApiKey}
                    onChange={(e) => setMurfApiKey(e.target.value)}
                    placeholder="Enter your Murf AI API key"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    Get your API key from{' '}
                    <a
                      href="https://murf.ai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      murf.ai
                    </a>
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div
                    className="w-4 h-4 rounded-full animate-pulse"
                    style={{ backgroundColor: getEmotionColor(currentEmotion) }}
                  />
                  <span className="text-sm font-medium text-gray-600">
                    {language === 'english' ? 'Current Mood:' : 'ప్రస్తుత మానసిక స్థితి:'}{' '}
                    <span className="capitalize">{currentEmotion}</span>
                  </span>
                </div>
                <button
                  onClick={handleDailyMotivation}
                  className="px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-full hover:from-green-600 hover:to-blue-600 transition-all flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  {language === 'english' ? 'Daily Motivation' : 'రోజువారీ ప్రేరణ'}
                </button>
              </div>

              <div className="h-96 overflow-y-auto mb-6 space-y-4 p-4 bg-gray-50 rounded-lg">
                {messages.length === 0 ? (
                  <div className="text-center text-gray-400 mt-20">
                    {language === 'english'
                      ? 'Click the microphone and start talking...'
                      : 'మైక్రోఫోన్‌ను క్లిక్ చేసి మాట్లాడటం ప్రారంభించండి...'}
                  </div>
                ) : (
                  messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-md px-6 py-4 rounded-2xl ${
                          message.type === 'user'
                            ? 'bg-blue-600 text-white'
                            : 'bg-white border-2 shadow-md'
                        }`}
                        style={
                          message.type === 'ai' && message.emotion
                            ? { borderColor: getEmotionColor(message.emotion) }
                            : {}
                        }
                      >
                        <p className="text-sm leading-relaxed">{message.text}</p>
                        {message.type === 'ai' && (
                          <button
                            onClick={() =>
                              speakResponse(message.text, language, useMurfAI, murfApiKey)
                            }
                            className="mt-2 text-xs flex items-center gap-1 text-gray-500 hover:text-blue-600"
                          >
                            <Volume2 className="w-3 h-3" />
                            {language === 'english' ? 'Play again' : 'మళ్లీ ఆడించు'}
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}

                {interimTranscript && (
                  <div className="flex justify-end">
                    <div className="max-w-md px-6 py-4 rounded-2xl bg-blue-100 text-blue-800 italic">
                      {interimTranscript}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-center">
                <button
                  onClick={toggleMicrophone}
                  disabled={isProcessing}
                  className={`relative w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isListening
                      ? 'bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/50 scale-110'
                      : 'bg-gradient-to-br from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 shadow-lg'
                  } ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {isListening ? (
                    <MicOff className="w-10 h-10 text-white animate-pulse" />
                  ) : (
                    <Mic className="w-10 h-10 text-white" />
                  )}
                  {isListening && (
                    <span className="absolute -top-2 -right-2 w-6 h-6 bg-red-600 rounded-full animate-ping" />
                  )}
                </button>
              </div>

              {speechError && (
                <p className="text-center text-red-600 mt-4 text-sm">Error: {speechError}</p>
              )}

              {isProcessing && (
                <p className="text-center text-gray-600 mt-4">
                  {language === 'english' ? 'Processing...' : 'ప్రాసెస్ చేస్తోంది...'}
                </p>
              )}
            </div>
          </div>

          {showHistory && (
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-lg p-6 sticky top-8">
                <h3 className="text-xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
                  <History className="w-5 h-5" />
                  {language === 'english' ? 'Conversation History' : 'సంభాషణ చరిత్ర'}
                </h3>
                <div className="h-[600px] overflow-y-auto space-y-3">
                  {conversationHistory.length === 0 ? (
                    <p className="text-gray-400 text-sm text-center mt-10">
                      {language === 'english' ? 'No history yet' : 'ఇంకా చరిత్ర లేదు'}
                    </p>
                  ) : (
                    conversationHistory.map((conv) => (
                      <div
                        key={conv.id}
                        className="p-3 bg-gray-50 rounded-lg border-l-4"
                        style={{ borderColor: getEmotionColor(conv.detected_emotion) }}
                      >
                        <div className="text-xs text-gray-500 mb-2">
                          {new Date(conv.created_at).toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-700 mb-2">
                          <strong>
                            {language === 'english' ? 'You:' : 'మీరు:'}
                          </strong>{' '}
                          {conv.user_message}
                        </div>
                        <div className="text-sm text-gray-600">
                          <strong>AI:</strong> {conv.ai_response.substring(0, 100)}
                          {conv.ai_response.length > 100 ? '...' : ''}
                        </div>
                        <div className="mt-2 text-xs">
                          <span
                            className="px-2 py-1 rounded-full text-white text-xs"
                            style={{ backgroundColor: getEmotionColor(conv.detected_emotion) }}
                          >
                            {conv.detected_emotion}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        <footer className="mt-12 text-center text-gray-600 text-sm">
          <p>
            {language === 'english'
              ? 'Built with love for students. Remember, you are not alone.'
              : 'విద్యార్థుల కోసం ప్రేమతో నిర్మించబడింది. మీరు ఒంటరిగా లేరు.'}
          </p>
          <p className="mt-2 text-xs text-gray-500">Team Voice Vertex</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
