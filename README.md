# Voice Buddy AI

**Team Name:** Voice Vertex

A friendly AI voice companion that listens to students, detects emotional keywords, and responds with motivational voice output. Built to help students who feel stressed and need someone to talk to.

## Problem Statement

Students often feel stressed but lack someone to talk to. Voice Buddy AI provides a supportive, judgment-free space where students can express their feelings and receive emotional support through natural voice interaction.

## Features

### Core Features

1. **Voice Input**
   - Web Speech API integration for capturing student voice input
   - Real-time speech-to-text conversion
   - Support for continuous and interim results

2. **Speech-to-Text Conversion**
   - Live transcription display
   - Support for both English and Telugu languages
   - Automatic language detection and switching

3. **Emotion Detection Logic**
   - Detects emotional keywords including:
     - stress, stressed, overwhelmed, pressure
     - sad, depressed, unhappy
     - lonely, alone, isolated
     - exam pressure, failing, test anxiety
     - tired, exhausted, fatigue
     - anxiety, anxious, nervous, worried
     - frustrated, angry, irritated
     - confused, lost, stuck

4. **Motivational Response Engine**
   - Context-aware supportive responses
   - 8 different emotion categories with tailored responses
   - Multiple response variations for each emotion
   - Natural, empathetic language

5. **AI Voice Output**
   - Murf AI Falcon model integration for premium text-to-speech
   - Fallback to browser Web Speech API
   - Natural, conversational voice output
   - Support for English and Telugu voices

6. **Multi-language Support**
   - Full English and Telugu language support
   - Easy language switching with one click
   - Localized UI text and voice output

7. **Simple UI Interface**
   - Clean, modern design with gradient backgrounds
   - Large, accessible microphone button
   - Real-time conversation display
   - Visual mood indicator with color-coding
   - Responsive design for all devices

### Bonus Features

1. **Daily Motivation Button**
   - Get inspiring daily motivational quotes
   - Available in both English and Telugu
   - Instant voice playback

2. **Conversation History Panel**
   - Persistent storage using Supabase database
   - View past conversations with timestamps
   - Color-coded emotion labels
   - Easily replay past responses

3. **Student Mood Detection**
   - Real-time mood indicator with pulsing animation
   - Color-coded emotions for easy recognition
   - Visual feedback during conversations

4. **Settings Panel**
   - Enable/disable Murf AI premium voices
   - API key management
   - Privacy-focused configuration

## Technology Stack

### Frontend
- **React 18** - Modern UI library
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Beautiful icons

### Voice Recognition
- **Web Speech API** - Browser-based speech recognition
- Real-time transcription
- Multi-language support

### Voice Output
- **Murf AI Falcon Model** - Premium AI voice synthesis
- **Web Speech Synthesis API** - Fallback TTS
- Natural voice generation

### Database
- **Supabase** - PostgreSQL database
- Real-time data sync
- Row Level Security policies

### Deployment
- Browser-based prototype
- No backend required (uses browser APIs + Supabase)

## Folder Structure

```
voice-buddy-ai/
├── src/
│   ├── components/           # React components (if needed)
│   ├── hooks/
│   │   └── useSpeechRecognition.ts  # Custom hook for speech recognition
│   ├── utils/
│   │   ├── emotionDetector.ts       # Emotion detection logic
│   │   └── speechSynthesis.ts       # Text-to-speech utilities
│   ├── lib/
│   │   └── supabase.ts              # Supabase client setup
│   ├── App.tsx                      # Main application component
│   ├── main.tsx                     # Application entry point
│   └── index.css                    # Global styles
├── supabase/
│   └── migrations/                  # Database migrations
├── index.html                       # HTML entry point
├── package.json                     # Dependencies
├── vite.config.ts                   # Vite configuration
├── tailwind.config.js               # Tailwind CSS config
└── README.md                        # This file
```

## Setup Instructions

### Prerequisites

- Node.js 18 or higher
- Modern web browser (Chrome, Edge, or Safari recommended)
- Microphone access
- Internet connection

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   The `.env` file is already configured with Supabase credentials:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Database Setup**
   The database schema is automatically created. The conversations table includes:
   - id (uuid)
   - user_message (text)
   - ai_response (text)
   - detected_emotion (text)
   - language (text)
   - created_at (timestamp)

4. **Start Development Server**
   ```bash
   npm run dev
   ```
   The application will open in your browser at `http://localhost:5173`

5. **Optional: Configure Murf AI**
   - Go to [murf.ai](https://murf.ai) and create an account
   - Get your API key from the dashboard
   - In the app, click Settings and enable Murf AI
   - Enter your API key
   - The app will automatically use Murf AI for voice output

### Browser Permissions

When you first use the app, your browser will ask for microphone permission. Click "Allow" to enable voice input.

## Demo Test Inputs

### Test Scenario 1: Stressed Student
**Input:** "I'm feeling so stressed about my exams"

**Expected Output:**
- Emotion detected: stressed
- Mood indicator: Red color
- Response: Supportive message about stress management
- Voice: Speaks the response in selected language

### Test Scenario 2: Lonely Student
**Input:** "I feel so lonely, I have no one to talk to"

**Expected Output:**
- Emotion detected: lonely
- Mood indicator: Purple color
- Response: Empathetic message about not being alone
- Voice: Comforting tone

### Test Scenario 3: Exam Pressure
**Input:** "The exam is tomorrow and I'm so worried about failing"

**Expected Output:**
- Emotion detected: exam pressure
- Mood indicator: Orange color
- Response: Encouraging message about exam preparation
- Voice: Motivational tone

### Test Scenario 4: Tired Student
**Input:** "I'm so exhausted from studying all night"

**Expected Output:**
- Emotion detected: tired
- Mood indicator: Yellow color
- Response: Advice about rest and self-care
- Voice: Gentle, caring tone

### Test Scenario 5: Anxiety
**Input:** "I have so much anxiety about my future"

**Expected Output:**
- Emotion detected: anxious
- Mood indicator: Light red color
- Response: Calming message with breathing advice
- Voice: Soothing tone

### Test Scenario 6: Telugu Language
**Steps:**
1. Click the language toggle button (🇮🇳 తెలుగు)
2. Speak in Telugu: "నేను చాలా ఒత్తిడిలో ఉన్నాను"

**Expected Output:**
- UI switches to Telugu
- Emotion detected from Telugu keywords
- Response in Telugu
- Telugu voice output

### Test Scenario 7: Daily Motivation
**Steps:**
1. Click "Daily Motivation" button

**Expected Output:**
- Random motivational quote appears
- Quote is spoken in selected language
- No emotion detection needed

### Test Scenario 8: Conversation History
**Steps:**
1. Have several conversations
2. Click the History icon

**Expected Output:**
- Side panel opens
- All past conversations displayed
- Color-coded emotion tags
- Timestamps for each conversation

## API Integration Example

### Murf AI Integration

```typescript
const response = await fetch('https://api.murf.ai/v1/speech/generate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'api-key': YOUR_API_KEY,
  },
  body: JSON.stringify({
    voiceId: 'en-US-neural2-F',
    model: 'falcon',
    text: 'Your motivational message here',
    format: 'MP3',
    sampleRate: 24000,
    style: 'Conversational',
    pitch: 0,
    speed: 100
  }),
});
```

### Supabase Integration

```typescript
// Insert conversation
await supabase.from('conversations').insert({
  user_message: 'User input',
  ai_response: 'AI response',
  detected_emotion: 'stressed',
  language: 'english',
});

// Fetch history
const { data } = await supabase
  .from('conversations')
  .select('*')
  .order('created_at', { ascending: false })
  .limit(50);
```

## How It Works

1. **User Interaction**
   - User clicks microphone button
   - Browser requests microphone permission (first time)
   - User speaks their concern

2. **Speech Processing**
   - Web Speech API captures audio
   - Converts speech to text in real-time
   - Displays interim results while speaking

3. **Emotion Analysis**
   - Text is analyzed for emotional keywords
   - Emotion is detected based on keyword matching
   - Color-coded mood indicator updates

4. **Response Generation**
   - Appropriate motivational response selected
   - Response matches detected emotion
   - Language preference applied

5. **Voice Output**
   - Response converted to speech
   - Murf AI or browser TTS used
   - Audio automatically plays

6. **Data Persistence**
   - Conversation saved to Supabase
   - History panel updates automatically
   - User can review past conversations

## Future Improvement Suggestions

### Short-term Improvements (1-2 weeks)
1. **Enhanced Emotion Detection**
   - Machine learning model for better accuracy
   - Sentiment analysis integration
   - Voice tone analysis

2. **User Profiles**
   - Anonymous user sessions
   - Personal mood tracking over time
   - Customizable response preferences

3. **Improved Voice Quality**
   - More natural voice models
   - Emotion-matched voice tones
   - Speed and pitch customization

4. **Better UI/UX**
   - Dark mode support
   - Animated mood transitions
   - Keyboard shortcuts
   - Accessibility improvements

### Medium-term Improvements (1-2 months)
1. **Advanced Features**
   - Journal/diary integration
   - Mood analytics dashboard
   - Weekly mood reports
   - Goal setting and tracking

2. **Social Features**
   - Share motivational quotes
   - Connect with peer support groups
   - Anonymous community forums
   - Buddy matching system

3. **Professional Support**
   - Integration with counseling services
   - Crisis detection and intervention
   - Resource recommendations
   - Appointment scheduling

4. **Personalization**
   - Custom motivational message library
   - Favorite responses
   - Personalized daily routines
   - Learning from past conversations

### Long-term Vision (3-6 months)
1. **AI Enhancement**
   - GPT-4 integration for natural conversations
   - Context-aware long-term memory
   - Proactive check-ins
   - Predictive mood detection

2. **Mobile Apps**
   - Native iOS app
   - Native Android app
   - Push notifications
   - Offline mode

3. **Institutional Integration**
   - School/university partnerships
   - Student wellness programs
   - Integration with learning management systems
   - Analytics for institutions

4. **Research & Development**
   - Clinical validation studies
   - Effectiveness measurements
   - Privacy-preserving data analysis
   - Open-source contributions

## Privacy & Security

- No user authentication required for demo
- Conversations stored anonymously
- No personal data collected
- Microphone access only when explicitly enabled
- API keys stored securely in browser
- Database protected with Row Level Security

## Browser Compatibility

- ✅ Chrome 25+ (Recommended)
- ✅ Edge 79+
- ✅ Safari 14.1+
- ❌ Firefox (Limited support for Web Speech API)
- ❌ Internet Explorer (Not supported)

## Troubleshooting

### Microphone Not Working
1. Check browser permissions
2. Ensure microphone is connected
3. Try refreshing the page
4. Use Chrome for best compatibility

### Voice Output Not Playing
1. Check system volume
2. Ensure speakers/headphones connected
3. Try toggling Murf AI on/off
4. Disable browser extensions that block audio

### Language Not Switching
1. Stop any active recording first
2. Then switch language
3. Start recording again

### History Not Loading
1. Check internet connection
2. Refresh the page
3. Clear browser cache if needed

## Contributing

This is a hackathon project by Team Voice Vertex. Future contributions welcome!

## License

MIT License - Free for educational and non-commercial use

## Team

**Team Voice Vertex**

Built with love for students. Remember, you are not alone.

## Acknowledgments

- Web Speech API by W3C
- Murf AI for premium voice synthesis
- Supabase for backend services
- All students who inspired this project

---

For questions or support, please reach out to Team Voice Vertex.
