export interface EmotionKeyword {
  keywords: string[];
  emotion: string;
  color: string;
}

export interface MotivationalResponse {
  english: string[];
  telugu: string[];
}

export const emotionKeywords: EmotionKeyword[] = [
  {
    keywords: ['stress', 'stressed', 'stressful', 'pressure', 'overwhelmed', 'burden'],
    emotion: 'stressed',
    color: '#ff6b6b'
  },
  {
    keywords: ['sad', 'depressed', 'down', 'unhappy', 'crying', 'tears'],
    emotion: 'sad',
    color: '#4dabf7'
  },
  {
    keywords: ['lonely', 'alone', 'isolated', 'nobody', 'no friends'],
    emotion: 'lonely',
    color: '#9775fa'
  },
  {
    keywords: ['exam', 'test', 'examination', 'exam pressure', 'failing', 'marks'],
    emotion: 'exam pressure',
    color: '#ffa94d'
  },
  {
    keywords: ['tired', 'exhausted', 'fatigue', 'sleepy', 'drained', 'worn out'],
    emotion: 'tired',
    color: '#fab005'
  },
  {
    keywords: ['anxiety', 'anxious', 'nervous', 'worried', 'panic', 'fear'],
    emotion: 'anxious',
    color: '#ff8787'
  },
  {
    keywords: ['angry', 'frustrated', 'annoyed', 'irritated', 'mad'],
    emotion: 'frustrated',
    color: '#ff6b9d'
  },
  {
    keywords: ['confused', 'lost', 'dont understand', 'unclear', 'stuck'],
    emotion: 'confused',
    color: '#69db7c'
  }
];

export const motivationalResponses: Record<string, MotivationalResponse> = {
  stressed: {
    english: [
      "I understand how you feel. Remember, you are doing your best.",
      "Take a deep breath. You've handled difficult situations before, and you can do it again.",
      "It's okay to feel stressed. Try taking a short break and doing something you enjoy.",
      "You are stronger than you think. One step at a time, you've got this."
    ],
    telugu: [
      "నేను మీ అనుభూతిని అర్థం చేసుకుంటున్నాను. మీరు మీ శాయశక్తులా ప్రయత్నిస్తున్నారు.",
      "లోతైన శ్వాస తీసుకోండి. మీరు ఈ పరిస్థితిని ఎదుర్కోగలరు.",
      "ఒత్తిడి అనుభవించడం సాధారణం. కొంచెం విశ్రాంతి తీసుకోండి.",
      "మీరు మీరు అనుకున్నదానికంటే బలంగా ఉన్నారు. మీరు చేయగలరు."
    ]
  },
  sad: {
    english: [
      "It's okay to feel sad sometimes. You are not alone in this.",
      "I'm here for you. Remember, difficult times don't last forever.",
      "Your feelings are valid. Be kind to yourself today.",
      "Every cloud has a silver lining. Better days are coming."
    ],
    telugu: [
      "కొన్నిసార్లు బాధగా అనిపించడం సరైనది. మీరు ఒంటరిగా లేరు.",
      "నేను మీ కోసం ఇక్కడ ఉన్నాను. కష్ట సమయాలు శాశ్వతం కావు.",
      "మీ అనుభూతులు చెల్లుబాటు అవుతాయి. మీతో మీరు దయగా ఉండండి.",
      "మంచి రోజులు వస్తాయి. ఆశను వదులుకోకండి."
    ]
  },
  lonely: {
    english: [
      "You are not alone. I'm here to listen and support you.",
      "Feeling lonely is tough, but remember - you are valued and important.",
      "Reach out to someone you trust. Connection can help heal loneliness.",
      "You matter more than you know. Better connections are waiting for you."
    ],
    telugu: [
      "మీరు ఒంటరిగా లేరు. నేను మీ మాటలు వినడానికి ఇక్కడ ఉన్నాను.",
      "ఒంటరితనం కష్టంగా ఉంటుంది, కానీ మీరు విలువైనవారు.",
      "మీరు విశ్వసించే వారితో మాట్లాడండి. అది సహాయపడుతుంది.",
      "మీరు మీరు అనుకున్నదానికంటే ముఖ్యమైనవారు."
    ]
  },
  'exam pressure': {
    english: [
      "Exams can be stressful, but remember - they don't define your worth.",
      "You've prepared well. Trust in your abilities and do your best.",
      "Take breaks while studying. Your mental health is more important than any exam.",
      "One exam doesn't determine your future. You have many opportunities ahead."
    ],
    telugu: [
      "పరీక్షలు ఒత్తిడిని కలిగిస్తాయి, కానీ అవి మీ విలువను నిర్ణయించవు.",
      "మీరు బాగా సిద్ధమయ్యారు. మీ సామర్థ్యాలపై నమ్మకం ఉంచండి.",
      "చదువుతున్నప్పుడు విరామాలు తీసుకోండి. మీ మానసిక ఆరోగ్యం ముఖ్యం.",
      "ఒక పరీక్ష మీ భవిష్యత్తును నిర్ణయించదు. మీకు అనేక అవకాశాలు ఉన్నాయి."
    ]
  },
  tired: {
    english: [
      "It's important to rest when you're tired. Take a short break and recharge.",
      "You've been working hard. Remember to take care of yourself.",
      "Feeling tired is your body's way of asking for rest. Listen to it.",
      "A well-rested mind works better. Consider taking a power nap."
    ],
    telugu: [
      "అలసిపోయినప్పుడు విశ్రాంతి తీసుకోవడం ముఖ్యం.",
      "మీరు కష్టపడుతున్నారు. మీరు మిమ్మల్ని చూసుకోండి.",
      "అలసట మీ శరీరం విశ్రాంతి కోరుతున్నట్లు సంకేతం.",
      "విశ్రాంతి తీసుకున్న మనస్సు బాగా పనిచేస్తుంది."
    ]
  },
  anxious: {
    english: [
      "Anxiety is challenging, but you can overcome it. Breathe slowly and deeply.",
      "Focus on what you can control. Let go of what you can't.",
      "You've survived 100% of your worst days. You're stronger than anxiety.",
      "Try grounding exercises: name 5 things you see, 4 you can touch, 3 you hear."
    ],
    telugu: [
      "ఆందోళన కష్టం, కానీ మీరు దానిని అధిగమించగలరు. నెమ్మదిగా శ్వసించండి.",
      "మీరు నియంత్రించగలిగే వాటిపై దృష్టి పెట్టండి.",
      "మీరు మీ చెత్త రోజులన్నింటినీ దాటుకొచ్చారు. మీరు బలంగా ఉన్నారు.",
      "గ్రౌండింగ్ వ్యాయామాలు ప్రయత్నించండి. ఇది మిమ్మల్ని శాంతపరుస్తుంది."
    ]
  },
  frustrated: {
    english: [
      "It's okay to feel frustrated. Take a moment to breathe and reset.",
      "Frustration is temporary. You have the power to change your perspective.",
      "Channel your frustration into positive action. You've got this.",
      "Take a walk or do something physical. Movement can help release frustration."
    ],
    telugu: [
      "నిరాశగా అనిపించడం సరైనది. కొంచెం శ్వాస తీసుకోండి.",
      "నిరాశ తాత్కాలికమైనది. మీ దృక్పథాన్ని మార్చుకోగలరు.",
      "మీ నిరాశను సానుకూల చర్యలో పెట్టండి.",
      "నడవండి లేదా శారీరక కార్యకలాపాలు చేయండి. కదలిక సహాయపడుతుంది."
    ]
  },
  confused: {
    english: [
      "Feeling confused is the first step to clarity. Take it one step at a time.",
      "Break down the problem into smaller parts. You'll find your way.",
      "It's okay to ask for help. Reaching out is a sign of strength.",
      "Sometimes stepping back helps you see things more clearly."
    ],
    telugu: [
      "గందరగోళంగా అనిపించడం స్పష్టతకు మొదటి అడుగు.",
      "సమస్యను చిన్న భాగాలుగా విభజించండి. మీరు మార్గం కనుగొంటారు.",
      "సహాయం అడగడం సరైనది. అది బలానికి సంకేతం.",
      "కొన్నిసార్లు వెనక్కి తీసుకోవడం మరింత స్పష్టంగా చూడటానికి సహాయపడుతుంది."
    ]
  },
  general: {
    english: [
      "Thank you for sharing with me. How can I support you better?",
      "I'm here to listen and help. You're doing great by reaching out.",
      "Remember, every challenge is an opportunity to grow stronger.",
      "You are capable of amazing things. Keep believing in yourself."
    ],
    telugu: [
      "నాతో పంచుకున్నందుకు ధన్యవాదాలు. నేను మీకు ఎలా మంచి సహాయం చేయగలను?",
      "నేను వినడానికి మరియు సహాయం చేయడానికి ఇక్కడ ఉన్నాను.",
      "ప్రతి సవాలు బలంగా ఎదగడానికి అవకాశం అని గుర్తుంచుకోండి.",
      "మీరు అద్భుతమైన విషయాలు చేయగలరు. మీపై నమ్మకం ఉంచుకోండి."
    ]
  }
};

export const dailyMotivations: MotivationalResponse = {
  english: [
    "Today is a new beginning. Make it count!",
    "Believe in yourself. You are braver than you think.",
    "Small progress is still progress. Keep going!",
    "Your potential is endless. Don't limit yourself.",
    "Success is not final, failure is not fatal. Keep moving forward.",
    "You are exactly where you need to be right now.",
    "Dream big, start small, act now.",
    "Every accomplishment starts with the decision to try."
  ],
  telugu: [
    "ఈరోజు ఒక కొత్త ప్రారంభం. దాన్ని విలువైనదిగా చేయండి!",
    "మీపై నమ్మకం ఉంచుకోండి. మీరు మీరు అనుకున్నదానికంటే ధైర్యవంతులు.",
    "చిన్న పురోగతి కూడా పురోగతే. కొనసాగించండి!",
    "మీ సామర్థ్యం అనంతం. మిమ్మల్ని పరిమితం చేసుకోకండి.",
    "విజయం అంతం కాదు, వైఫల్యం ప్రాణాంతకం కాదు. ముందుకు సాగండి.",
    "మీరు ఇప్పుడు ఉండాల్సిన చోట ఖచ్చితంగా ఉన్నారు.",
    "పెద్దగా కలలు కనండి, చిన్నగా ప్రారంభించండి, ఇప్పుడే చర్య తీసుకోండి.",
    "ప్రతి సాఫల్యం ప్రయత్నించే నిర్ణయంతో ప్రారంభమవుతుంది."
  ]
};

export function detectEmotion(text: string): string {
  const lowerText = text.toLowerCase();

  for (const emotionData of emotionKeywords) {
    for (const keyword of emotionData.keywords) {
      if (lowerText.includes(keyword.toLowerCase())) {
        return emotionData.emotion;
      }
    }
  }

  return 'general';
}

export function getEmotionColor(emotion: string): string {
  const emotionData = emotionKeywords.find(e => e.emotion === emotion);
  return emotionData?.color || '#868e96';
}

export function getMotivationalResponse(emotion: string, language: 'english' | 'telugu'): string {
  const responses = motivationalResponses[emotion] || motivationalResponses.general;
  const responseList = responses[language];
  const randomIndex = Math.floor(Math.random() * responseList.length);
  return responseList[randomIndex];
}

export function getDailyMotivation(language: 'english' | 'telugu'): string {
  const motivations = dailyMotivations[language];
  const randomIndex = Math.floor(Math.random() * motivations.length);
  return motivations[randomIndex];
}
