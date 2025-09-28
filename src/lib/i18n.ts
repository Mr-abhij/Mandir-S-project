// Internationalization (i18n) support for multilingual features
export interface Translation {
  [key: string]: string | Translation;
}

export const translations: Record<string, Translation> = {
  en: {
    common: {
      loading: "Loading...",
      refresh: "Refresh",
      back: "Back",
      next: "Next",
      submit: "Submit",
      cancel: "Cancel",
      save: "Save",
      edit: "Edit",
      delete: "Delete",
      search: "Search",
      filter: "Filter",
      close: "Close"
    },
    navigation: {
      home: "Home",
      booking: "Book Token",
      status: "Crowd Status",
      forecast: "AI Forecast",
      traffic: "Traffic & Mobility",
      accessibility: "Accessibility",
      emergency: "Emergency"
    },
    temple: {
      name: "Sacred Temple",
      timings: "Temple Timings",
      facilities: "Facilities",
      routes: "Routes",
      waitTime: "Wait Time",
      crowdLevel: "Crowd Level",
      darshan: "Darshan"
    },
    booking: {
      title: "Book Darshan Token",
      name: "Full Name",
      phone: "Phone Number",
      members: "Number of Members",
      slot: "Preferred Time Slot",
      book: "Book Token"
    },
    emergency: {
      title: "Emergency Contacts",
      police: "Police",
      medical: "Medical Emergency",
      fire: "Fire Department",
      temple: "Temple Security"
    }
  },
  hi: {
    common: {
      loading: "लोड हो रहा है...",
      refresh: "रीफ्रेश",
      back: "वापस",
      next: "आगे",
      submit: "जमा करें",
      cancel: "रद्द करें",
      save: "सेव करें",
      edit: "संपादित करें",
      delete: "हटाएं",
      search: "खोजें",
      filter: "फिल्टर",
      close: "बंद करें"
    },
    navigation: {
      home: "होम",
      booking: "टोकन बुक करें",
      status: "भीड़ की स्थिति",
      forecast: "एआई पूर्वानुमान",
      traffic: "यातायात और गतिशीलता",
      accessibility: "पहुंच",
      emergency: "आपातकाल"
    },
    temple: {
      name: "पवित्र मंदिर",
      timings: "मंदिर का समय",
      facilities: "सुविधाएं",
      routes: "मार्ग",
      waitTime: "प्रतीक्षा समय",
      crowdLevel: "भीड़ का स्तर",
      darshan: "दर्शन"
    },
    booking: {
      title: "दर्शन टोकन बुक करें",
      name: "पूरा नाम",
      phone: "फोन नंबर",
      members: "सदस्यों की संख्या",
      slot: "पसंदीदा समय स्लॉट",
      book: "टोकन बुक करें"
    },
    emergency: {
      title: "आपातकालीन संपर्क",
      police: "पुलिस",
      medical: "चिकित्सा आपातकाल",
      fire: "दमकल विभाग",
      temple: "मंदिर सुरक्षा"
    }
  },
  te: {
    common: {
      loading: "లోడ్ అవుతోంది...",
      refresh: "రీఫ్రెష్",
      back: "వెనుకకు",
      next: "తదుపరి",
      submit: "సమర్పించు",
      cancel: "రద్దు చేయి",
      save: "సేవ్ చేయి",
      edit: "సవరించు",
      delete: "తొలగించు",
      search: "వెతుకు",
      filter: "ఫిల్టర్",
      close: "మూసివేయి"
    },
    navigation: {
      home: "హోమ్",
      booking: "టోకెన్ బుక్ చేయండి",
      status: "గుంపు స్థితి",
      forecast: "AI అంచనా",
      traffic: "ట్రాఫిక్ & మొబిలిటీ",
      accessibility: "ప్రాప్యత",
      emergency: "అత్యవసరం"
    },
    temple: {
      name: "పవిత్ర దేవాలయం",
      timings: "దేవాలయ సమయాలు",
      facilities: "సౌకర్యాలు",
      routes: "మార్గాలు",
      waitTime: "వేచి ఉండే సమయం",
      crowdLevel: "గుంపు స్థాయి",
      darshan: "దర్శనం"
    },
    booking: {
      title: "దర్శన టోకెన్ బుక్ చేయండి",
      name: "పూర్తి పేరు",
      phone: "ఫోన్ నంబర్",
      members: "సభ్యుల సంఖ్య",
      slot: "ఇష్టపడే సమయ స్లాట్",
      book: "టోకెన్ బుక్ చేయండి"
    },
    emergency: {
      title: "అత్యవసర పరిచయాలు",
      police: "పోలీసులు",
      medical: "వైద్య అత్యవసరం",
      fire: "అగ్నిమాపక విభాగం",
      temple: "దేవాలయ భద్రత"
    }
  },
  kn: {
    common: {
      loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
      refresh: "ರಿಫ್ರೆಶ್",
      back: "ಹಿಂದೆ",
      next: "ಮುಂದೆ",
      submit: "ಸಲ್ಲಿಸಿ",
      cancel: "ರದ್ದುಮಾಡಿ",
      save: "ಉಳಿಸಿ",
      edit: "ಸಂಪಾದಿಸಿ",
      delete: "ಅಳಿಸಿ",
      search: "ಹುಡುಕಿ",
      filter: "ಫಿಲ್ಟರ್",
      close: "ಮುಚ್ಚಿ"
    },
    navigation: {
      home: "ಮುಖ್ಯಪುಟ",
      booking: "ಟೋಕನ್ ಬುಕ್ ಮಾಡಿ",
      status: "ಗುಂಪಿನ ಸ್ಥಿತಿ",
      forecast: "AI ಮುನ್ಸೂಚನೆ",
      traffic: "ಟ್ರಾಫಿಕ್ ಮತ್ತು ಮೊಬಿಲಿಟಿ",
      accessibility: "ಪ್ರವೇಶಿಸುವಿಕೆ",
      emergency: "ತುರ್ತು"
    },
    temple: {
      name: "ಪವಿತ್ರ ದೇವಾಲಯ",
      timings: "ದೇವಾಲಯದ ಸಮಯ",
      facilities: "ಸೌಲಭ್ಯಗಳು",
      routes: "ಮಾರ್ಗಗಳು",
      waitTime: "ಕಾಯುವ ಸಮಯ",
      crowdLevel: "ಗುಂಪಿನ ಮಟ್ಟ",
      darshan: "ದರ್ಶನ"
    },
    booking: {
      title: "ದರ್ಶನ ಟೋಕನ್ ಬುಕ್ ಮಾಡಿ",
      name: "ಪೂರ್ಣ ಹೆಸರು",
      phone: "ಫೋನ್ ಸಂಖ್ಯೆ",
      members: "ಸದಸ್ಯರ ಸಂಖ್ಯೆ",
      slot: "ಆದ್ಯತೆಯ ಸಮಯ ಸ್ಲಾಟ್",
      book: "ಟೋಕನ್ ಬುಕ್ ಮಾಡಿ"
    },
    emergency: {
      title: "ತುರ್ತು ಸಂಪರ್ಕಗಳು",
      police: "ಪೊಲೀಸ್",
      medical: "ವೈದ್ಯಕೀಯ ತುರ್ತು",
      fire: "ಅಗ್ನಿಶಾಮಕ ಇಲಾಖೆ",
      temple: "ದೇವಾಲಯ ಭದ್ರತೆ"
    }
  },
  ta: {
    common: {
      loading: "ஏற்றுகிறது...",
      refresh: "புதுப்பிக்கவும்",
      back: "பின்னால்",
      next: "அடுத்து",
      submit: "சமர்ப்பிக்கவும்",
      cancel: "ரத்துசெய்",
      save: "சேமிக்கவும்",
      edit: "திருத்தவும்",
      delete: "நீக்கவும்",
      search: "தேடவும்",
      filter: "வடிகட்டி",
      close: "மூடவும்"
    },
    navigation: {
      home: "முகப்பு",
      booking: "டோக்கன் பதிவு",
      status: "கூட்ட நிலை",
      forecast: "AI முன்னறிவிப்பு",
      traffic: "போக்குவரத்து மற்றும் இயக்கம்",
      accessibility: "அணுகல்",
      emergency: "அவசரம்"
    },
    temple: {
      name: "புனித கோவில்",
      timings: "கோவில் நேரம்",
      facilities: "வசதிகள்",
      routes: "வழிகள்",
      waitTime: "காத்திருக்கும் நேரம்",
      crowdLevel: "கூட்ட அளவு",
      darshan: "தரிசனம்"
    },
    booking: {
      title: "தரிசன டோக்கன் பதிவு",
      name: "முழு பெயர்",
      phone: "தொலைபேசி எண்",
      members: "உறுப்பினர்களின் எண்ணிக்கை",
      slot: "விருப்பமான நேர ஸ்லாட்",
      book: "டோக்கன் பதிவு செய்யவும்"
    },
    emergency: {
      title: "அவசர தொடர்புகள்",
      police: "காவல்துறை",
      medical: "மருத்துவ அவசரம்",
      fire: "தீயணைப்புத் துறை",
      temple: "கோவில் பாதுகாப்பு"
    }
  }
};

let currentLanguage = 'en';

export const setLanguage = (lang: string) => {
  if (translations[lang]) {
    currentLanguage = lang;
    localStorage.setItem('preferred_language', lang);
  }
};

export const getCurrentLanguage = () => currentLanguage;

export const t = (key: string): string => {
  const keys = key.split('.');
  let value: any = translations[currentLanguage];
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return typeof value === 'string' ? value : key;
};

// Initialize language from localStorage
const savedLang = localStorage.getItem('preferred_language');
if (savedLang && translations[savedLang]) {
  currentLanguage = savedLang;
}
