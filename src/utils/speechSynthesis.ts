export interface MurfVoiceConfig {
  voiceId: string;
  model: string;
  language: string;
}

export const voiceConfigs: Record<string, MurfVoiceConfig> = {
  english: {
    voiceId: 'en-US-neural2-F',
    model: 'falcon',
    language: 'en-US'
  },
  telugu: {
    voiceId: 'te-IN-Standard-A',
    model: 'falcon',
    language: 'te-IN'
  }
};

export async function generateSpeechWithMurf(
  text: string,
  language: 'english' | 'telugu',
  apiKey: string
): Promise<string> {
  const config = voiceConfigs[language];

  try {
    const response = await fetch('https://api.murf.ai/v1/speech/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': apiKey,
      },
      body: JSON.stringify({
        voiceId: config.voiceId,
        model: config.model,
        text: text,
        format: 'MP3',
        sampleRate: 24000,
        style: 'Conversational',
        pitch: 0,
        speed: 100
      }),
    });

    if (!response.ok) {
      throw new Error(`Murf API error: ${response.status}`);
    }

    const data = await response.json();
    return data.audioFile;
  } catch (error) {
    console.error('Error generating speech with Murf AI:', error);
    throw error;
  }
}

export function fallbackTextToSpeech(text: string, language: 'english' | 'telugu'): void {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'telugu' ? 'te-IN' : 'en-US';
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    const voices = speechSynthesis.getVoices();
    const preferredVoice = voices.find(voice =>
      voice.lang.startsWith(utterance.lang)
    );

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    speechSynthesis.speak(utterance);
  }
}

export async function speakResponse(
  text: string,
  language: 'english' | 'telugu',
  useMurf: boolean,
  apiKey?: string
): Promise<void> {
  if (useMurf && apiKey) {
    try {
      const audioUrl = await generateSpeechWithMurf(text, language, apiKey);
      const audio = new Audio(audioUrl);
      await audio.play();
    } catch (error) {
      console.warn('Murf AI failed, falling back to browser TTS:', error);
      fallbackTextToSpeech(text, language);
    }
  } else {
    fallbackTextToSpeech(text, language);
  }
}
