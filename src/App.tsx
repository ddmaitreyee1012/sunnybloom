/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import WalkingMario from './components/WalkingMario';
import CartoonBuddies from './components/CartoonBuddies';
import { 
  Sparkles, 
  Droplets, 
  Grid3X3, 
  Clock, 
  HelpCircle, 
  Waves, 
  TrendingUp, 
  Sun, 
  Globe, 
  Radio, 
  ArrowLeft, 
  Plus, 
  Trash2, 
  AlertCircle, 
  Volume2, 
  VolumeX, 
  Heart, 
  Compass, 
  Send,
  Lock,
  ShieldCheck,
  Search,
  Key,
  Info
} from 'lucide-react';

// Define the 10 modules
type ModuleID = 
  | 'blossom-pulse'
  | 'petal-sim'
  | 'nursery-layout'
  | 'growth-chronology'
  | 'diagnostic-dome'
  | 'voc-sensor'
  | 'lifecycle-predictor'
  | 'solar-luminosity'
  | 'environment-matrix'
  | 'acoustic-vibrations';

interface ModuleConfig {
  id: ModuleID;
  title: string;
  subtitle: string;
  keyword: string;
  icon: string;
  colorClass: string; // Tailored Pink + Sky Blue classes
  description: string;
}

const translations = {
  en: {
    title: "SunnyBloom Bio-Garden Palace",
    subtitle: "Playful Botanical Cartoon Kingdom",
    byline: "A Living, Jumping Flower Paradise of Yellow, Green, Blue & Pink",
    bloomProgress: "Flower Magic Scale",
    emailAuth: "Enter Your Guard Email Access",
    enterDoorway: "Enter SunnyBloom Palace Doorway",
    activeModel: "Chamber Essence Engine Active",
    analyst: "Head Gardener",
    subsonics: "Subsonics Ambient",
    muted: "Muted (Click to Play)",
    aiAssist: "Botanical Companion",
    magicKeyTitle: "Magic Keyword Gateway Portal",
    magicKeySub: "Walk back-to-back inside chambers with mystical gateway keys",
    magicKeyHelp: "Enter phrases like orchid, fluid, nursery, growth, health, or scent to slide open portals.",
    placeholderKeyword: "Type portal keyword...",
    unrecognizedKey: "❌ Unrecognized doorway frequency. Try keywords like \"orchid\", \"fluid\", \"nursery\", \"growth\", \"health\", or \"scent\".",
    enteringChamber: "Accessing Bio-Dome Chamber",
    aligningCore: "Aligning Core Deck Hub",
    securingTitle: "SECURED PALACE DEEP RESEARCH INFRASTRUCTURE",
    welcomeTitle: "Transforming floricultural monitoring into neon digital art.",
    welcomeDesc: "We developed a multi-module command deck styled with delicate sakura cherry blossoms, ocean neon-sky blues, and rich royal indigos. Each module maps physically to botanical metrics like cell sap viscosity, molecular scent waves, or celestial day paths.",
    modulesTen: "10 Modules",
    interactive3d: "Interactive 3D Canvas",
    geminiBot: "Natural Botanist Guidance",
    exploreChambers: "Explore Bio-Chamber Doorways",
    selectChamber: "Select chamber card to tunnel in",
    backToCore: "Back to Main Core Deck",
    welcomeCharacterTitle: "Hi, I am Mini Mario Botanist! 🌟",
    welcomeCharacterBubble: "Welcome to this enchanted chamber! Travel back-to-back through the 3D double folding doorways or use magic portals to find exotic pink and blue floral rooms. Let's make our garden bloom!",
    giftBoxTitle: "🎁 Enchanted Disney Gift Box of PhytoLily",
    verifyingAura: "Verifying Botanical aura...",
    expertDiagnosticsOffline: "Expert Diagnostics system bypass offline",
    connectionFault: "Connection Fault",
    bloomRegistry: "Blossom Registry",
    addFlowerDescription: "Add new exotic flowers to recalibrate the bio-signals matrix.",
    flowerName: "Flower Name",
    healthRating: "Quick Metaphorical Health Rating"
  },
  ta: {
    title: "சன்னிப்ளூம் பயோ-கார்டன் அரண்மனை",
    subtitle: "விளையாட்டுத்தனமான தாவரவியல் கார்ட்டூன் ராஜ்ஜியம்",
    byline: "மஞ்சள், பச்சை, நீலம் & இளஞ்சிவப்பு நிறங்களின் வாழும் மலர் சொர்க்கம்",
    bloomProgress: "மலர் மலர்ச்சி காரணி",
    emailAuth: "பகுப்பாய்வாளர் மின்னஞ்சல் ஐடி அங்கீகாரம்",
    enterDoorway: "வாயில் போர்டல் உள்ளே நுழையுங்கள்",
    activeModel: "சேம்பர் எசென்ஸ் இன்ஜின் ஆக்டிவ்",
    analyst: "தலைமைத் தோட்டக்காரர்",
    subsonics: "சுற்றுப்புற ஒலி",
    muted: "ஒலி முடக்கப்பட்டது (ஒலிக்க கிளிக் செய்க)",
    aiAssist: "துணைவன்",
    magicKeyTitle: "மேகிக் முக்கிய குறியீடு வாயில்",
    magicKeySub: "மந்திர நுழைவாயில் விசைகளுடன் அறைகளுக்குள் பின்னுக்கு பின் செல்லுங்கள்",
    magicKeyHelp: "போர்டல்களைத் திறக்க orchid, fluid, nursery, growth, health, அல்லது scent போன்ற சொற்களை உள்ளிடவும்.",
    placeholderKeyword: "போர்டல் முக்கிய சொல்லை உள்ளிடவும்...",
    unrecognizedKey: "❌ அங்கீகரிக்கப்படாத குறியீடு. orchid, fluid, nursery, growth, health, அல்லது scent போன்ற சொற்களைப் பயன்படுத்தவும்.",
    enteringChamber: "பயோ-டோம் அறைக்குள் நுழைகிறது",
    aligningCore: "முக்கிய டெக் மையத்தை சீரமைக்கிறது",
    securingTitle: "பாதுகாப்பான அரண்மனை ஆழ்ந்த ஆராய்ச்சி உள்கட்டமைப்பு",
    welcomeTitle: "மலரியல் கண்காணிப்பை கார்ட்டூன் கலை ராஜ்ஜியமாக மாற்றுகிறது.",
    welcomeDesc: "மஞ்சள், பச்சை, நீலம் மற்றும் இளஞ்சிவப்பு நிறங்களின் சன்னிப்ளூம் அரண்மனையை நாங்கள் உருவாக்கியுள்ளோம்.",
    modulesTen: "10 பிரிவுகள்",
    interactive3d: "ஊடாடும் 3D உலகம்",
    geminiBot: "இயற்கை தாவரவியலாளர்",
    exploreChambers: "பயோ-அறைகளின் கதவுகளை ஆராயுங்கள்",
    selectChamber: "சேம்பர் கார்டைத் தேர்ந்தெடுக்கவும்",
    backToCore: "முக்கிய மையத்திற்குத் திரும்பு",
    welcomeCharacterTitle: "வணக்கம், நான் மினி மாரியோ தாவரவியலாளர்! 🌟",
    welcomeCharacterBubble: "இந்த மந்திர அரண்மனைக்கு உங்களை வரவேற்கிறேன்! மினி மாரியோ மற்றும் நண்பர்களுடன் பழகி மகிழுங்கள்.",
    giftBoxTitle: "🎁 ஃபைட்டோலிலியின் மந்திர டிஸ்னி பரிசுப் பெட்டி",
    verifyingAura: "தாவரவியல் ஒளியை சரிபார்க்கிறது...",
    expertDiagnosticsOffline: "நிபுணர் கண்டறிதல் ஆஃப்லைன்",
    connectionFault: "இணைப்பு பிழை",
    bloomRegistry: "மலர் பதிவேடு",
    addFlowerDescription: "புதிய பூக்களை சேர்க்கவும்.",
    flowerName: "பூவின் பெயர்",
    healthRating: "உடனடி சுகாதார ரேட்டிங்"
  },
  hi: {
    title: "सनीब्लूम बायो-गार्डन पैलेस",
    subtitle: "मज़ेदार वानस्पतिक कार्टून साम्राज्य",
    byline: "पीले, हरे, नीले और गुलाबी रंगों का एक जीवित, कूदता हुआ फूलों का स्वर्ग",
    bloomProgress: "फूल प्रवर्धन स्तर",
    emailAuth: "प्रवेश द्वार ईमेल प्रमाणन",
    enterDoorway: "प्रवेश द्वार चुनें",
    activeModel: "चैंबर जीवंत शक्ति सक्रिय",
    analyst: "मुख्य माली",
    subsonics: "सबसोनिक्स परिवेश ध्वनि",
    muted: "मौन (सुनने के लिए क्लिक करें)",
    aiAssist: "मददगार साथी",
    magicKeyTitle: "जादुई कीवर्ड द्वार प्रवेशक",
    magicKeySub: "रहस्यमयी गेटवे कुंजियों के साथ कक्षों के अंदर प्रवेश करें",
    magicKeyHelp: "पोर्टल खोलने के लिए orchid, fluid, nursery, growth, health, या scent जैसे कीवर्ड दर्ज करें।",
    placeholderKeyword: "पोर्टल कीवर्ड टाइप करें...",
    unrecognizedKey: "❌ अपरिचित प्रवेश द्वार। orchid, fluid, nursery, growth, health, या scent जैसे कीवर्ड आज़माएं।",
    enteringChamber: "बायो-डोम कक्ष में प्रवेश",
    aligningCore: "मुख्य डेक हब संरेखण",
    securingTitle: "सुरक्षित पैलेस गहरी अनुसंधान संरचना",
    welcomeTitle: "पुष्प कृषि निगरानी को कार्टून कला साम्राज्य में बदलना।",
    welcomeDesc: "हमने नाजुक चेरी ब्लॉसम, सुंदर पीले, चमकीले हरे, स्काई ब्लूज़ और गुलाबी रंगों की जादुई दुनिया पेश की है।",
    modulesTen: "10 अनुकूलित मॉड्यूल",
    interactive3d: "इंटरएक्टिव 3D दुनिया",
    geminiBot: "प्राकृतिक सलाहकार",
    exploreChambers: "बायो-चैंबर द्वारों का पता लगाएं",
    selectChamber: "चैंबर कार्ड चुनें",
    backToCore: "मुख्य हब पर वापस जाएं",
    welcomeCharacterTitle: "नमस्ते, मैं मिनी मारियो वनस्पतिशास्त्री हूँ! 🌟",
    welcomeCharacterBubble: "इस जादुई कार्टून पैलेस में स्वागत है! मिनी मारियो और दोस्तों के साथ घूमें।",
    giftBoxTitle: "🎁 फ़ाइटोलिली का जादुई डिज्नी गिफ़्ट बॉक्स",
    verifyingAura: "वानस्पतिक ऊर्जा की जांच...",
    expertDiagnosticsOffline: "विशेषज्ञ निदान ऑफलाइन",
    connectionFault: "कनेक्शन त्रुटि",
    bloomRegistry: "फूलों का बगीचा",
    addFlowerDescription: "नए फूलों को जोडें और बहार फैलाएं।",
    flowerName: "फूल का नाम",
    healthRating: "त्वरित स्वास्थ्य रेटिंग"
  },
  te: {
    title: "సన్నీబ్లూమ్ బయో-గార్డెన్ ప్యాలెస్",
    subtitle: "మనోహరమైన కార్టూన్ వృక్షసామ్రాజ్యం",
    byline: "పసుపు, ఆకుపచ్చ, నీలం మరియు గులాబీ రంగుల సజీవ పుష్ప స్వర్గం",
    bloomProgress: "పుష్పించే తరంగం",
    emailAuth: "గార్డెన్ యాక్సెస్ ఈమెయిల్",
    enterDoorway: "ప్యాలెస్ ద్వారంలోనికి రండి",
    activeModel: "చాంబర్ సజీవ శక్తి క్రియాశీలం",
    analyst: "ప్రధాన తోటమాలి",
    subsonics: "పరిసర సబ్‌సోనిక్ నాదం",
    muted: "మ్యూట్ చేయబడింది (వినడానికి క్లిక్ చేయండి)",
    aiAssist: "సహాయక వృక్ష భాగస్వామి",
    magicKeyTitle: "మ్యాజిక్ కీవర్డ్ యాక్సెసర్",
    magicKeySub: "అద్భుతమైన గేట్‌వే కీలతో గదుల లోపలికి ప్రవేశించండి",
    magicKeyHelp: "గోడలు తెరవడానికి orchid, fluid, nursery, growth, health, లేదా scent వంటి పదాలు టైప్ చేయండి.",
    placeholderKeyword: "కీవర్డ్ టైప్ చేయండి...",
    unrecognizedKey: "❌ గుర్తించబడని ఫ్రీక్వెన్సీ. దయచేసి orchid, fluid, nursery, growth, health, లేదా scent వంటి పదాలు వాడండి.",
    enteringChamber: "బయో-డోమ్ చాంబర్ లోకి ప్రవేశిస్తోంది",
    aligningCore: "ప్రధాన డెక్ హబ్‌ను సిద్ధం చేస్తోంది",
    securingTitle: "సురక్షిత క్లయింట్-సర్వర్ లోతైన పరిశోధన",
    welcomeTitle: "పుష్ప పర్యవేక్షణను నియాన్ డిజిటల్ కళగా మార్చడం.",
    welcomeDesc: "చెర్రీ బ్లూసమ్స్ పింక్, స్కై బ్లూ మరియు రాయల్ ఇండిగో రంగులలో రూపొందించబడిన బయో-డెక్ను మేము నిర్మించాము.",
    modulesTen: "10 మాడ్యూల్స్",
    interactive3d: "ఇంటరాక్టివ్ 3D కాన్వాస్",
    geminiBot: "వృక్షశాస్త్రజ్ఞుడు",
    exploreChambers: "బయో-చాంబర్ ద్వారాలను అన్వేషించండి",
    selectChamber: "లోపలికి వెళ్ళడానికి చాంబర్ కార్డును ఎంచుకోండి",
    backToCore: "ప్రధాన హబ్‌కు తిరిగి వెళ్ళండి",
    welcomeCharacterTitle: "హలో, నేను మినీ మారీయో వృక్షశాస్త్రజ్ఞుడిని! 🌟",
    welcomeCharacterBubble: "ఈ మాయా గదుల తోటకు స్వాగతం! 3D డబుల్ డోర్ ద్వారా తిరిగి ప్రయాణించండి. మన పువ్వులను అందంగా పూయిద్దాం!",
    giftBoxTitle: "🎁 ఫైటోలిలి యొక్క మాయా డిస్నీ గిఫ్ట్ బాక్స్",
    verifyingAura: "వృక్షశాస్త్ర ప్రకాశాన్ని ధృవీకరిస్తోంది...",
    expertDiagnosticsOffline: "నిపుణుల విశ్లేషణ సర్వర్ ఆఫ్ లైన్",
    connectionFault: "కనెక్టివిటీ లోపం",
    bloomRegistry: "పూల రిజిస్ట్రీ",
    addFlowerDescription: "బయో-సిగ్నల్స్ మ్యాట్రిక్స్ ను రీకాలిబ్రేట్ చేయడానికి కొత్త పూలను జోడించండి.",
    flowerName: "పువ్వు పేరు",
    healthRating: "తక్షణ ఆరోగ్య రేటింగ్"
  }
};
const languagesList = [
  { code: 'en' as const, label: 'English' },
  { code: 'ta' as const, label: 'தமிழ்' },
  { code: 'hi' as const, label: 'हिन्दी' },
  { code: 'te' as const, label: 'తెలుగు' }
];

export default function App() {
  // Localization state
  const [language, setLanguage] = useState<'en' | 'ta' | 'hi' | 'te'>('en');
  const t = translations[language];

  // Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [userEmail, setUserEmail] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [authLoading, setAuthLoading] = useState<boolean>(false);
  
  // Interactive blue flower bloom slider state for login page
  const [bloomRatio, setBloomRatio] = useState<number>(0.3); // 0.0 to 1.0

  // Navigation and transition pathing
  const [activeModule, setActiveModule] = useState<ModuleID | 'core'>('core');
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [transitionTarget, setTransitionTarget] = useState<ModuleID | 'core'>('core');
  const [currentChamberIdx, setCurrentChamberIdx] = useState<number>(0);
  const [doorState, setDoorState] = useState<'closed' | 'open'>('closed');

  // Magic Keyword Gateway input
  const [magicQuery, setMagicQuery] = useState<string>('');
  const [magicFeedback, setMagicFeedback] = useState<string>('');

  // Right-side AI Botanical chat panel ("PhytoLily")
  const [isChatOpen, setIsChatOpen] = useState<boolean>(true);
  const [chatInput, setChatInput] = useState<string>('');
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'lily'; text: string; timestamp: string }>>([
    { 
      sender: 'lily', 
      text: "Greetings, light-bearer! 🌸 I am PhytoLily, your cybernetic bio-botanist. Our bio-deck is humming wonderfully! Ask me anything about neon-sky hydration, orchid calyx nodes, or botanical micro-frequencies.", 
      timestamp: 'Just now' 
    }
  ]);
  const [chatLoading, setChatLoading] = useState<boolean>(false);

  // Audio Context procedural sound states
  const [audioEnabled, setAudioEnabled] = useState<boolean>(false);
  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Module 1 (Blossom Registry) states
  const [calibratedBlooms, setCalibratedBlooms] = useState<Array<{ id: string; name: string; health: number; ph: number; temp: number; color: string }>>([
    { id: 'b1', name: 'Cerulean Sky Orchid', health: 91, ph: 6.2, temp: 23.4, color: 'text-sky-500' },
    { id: 'b2', name: 'Cotton-Candy Peony', health: 84, ph: 5.8, temp: 21.9, color: 'text-pink-500' },
    { id: 'b3', name: 'Royal Indigo Lily', health: 78, ph: 6.5, temp: 24.1, color: 'text-indigo-600' }
  ]);
  const [newBloomName, setNewBloomName] = useState<string>('');
  const [newBloomType, setNewBloomType] = useState<string>('Cerulean Sky Orchid');

  // Module 2 (3D Petal Fluid Simulation) sliders
  const [petalWarmth, setPetalWarmth] = useState<number>(60);
  const [waterViscosity, setWaterViscosity] = useState<number>(45);
  const [oscillatingFrequency, setOscillatingFrequency] = useState<number>(30);

  // Module 3 (Hot-House Tile Grid) states
  const [nurseryGrid, setNurseryGrid] = useState<Array<{ id: string; row: number; col: number; type: 'sensor' | 'sprinkler' | 'heater' }>>([
    { id: 'g1', row: 2, col: 3, type: 'sensor' },
    { id: 'g2', row: 4, col: 6, type: 'sprinkler' },
    { id: 'g3', row: 5, col: 2, type: 'heater' }
  ]);
  const [activeTileType, setActiveTileType] = useState<'sensor' | 'sprinkler' | 'heater'>('sensor');

  // Module 4 (Growth Chronology) state
  const [chronologicalStage, setChronologicalStage] = useState<'seed' | 'sprout' | 'foliage' | 'budding' | 'blossoming'>('budding');

  // Module 5 (Alchemical Diagnostics) form states
  const [customSubject, setCustomSubject] = useState<string>('');
  const [symptomSelection, setSymptomSelection] = useState<string>('Petal Tip Yellowing');
  const [extraAnomalies, setExtraAnomalies] = useState<string>('');
  const [diagnosticCure, setDiagnosticCure] = useState<string>('');
  const [diagnosisPending, setDiagnosisPending] = useState<boolean>(false);

  // Module 6 (Scent Sensor Waves) sliders
  const [roseKetoneValue, setRoseKetoneValue] = useState<number>(72);
  const [linaloolValue, setLinaloolValue] = useState<number>(54);
  const [pollenReleaseRate, setPollenReleaseRate] = useState<number>(32);

  // Module 7 (Hydration Forecast) coefficients
  const [targetSoilPh, setTargetSoilPh] = useState<number>(6.2);
  const [lightHours, setLightHours] = useState<number>(14.5);
  const [projectionWeeks, setProjectionWeeks] = useState<number>(6);

  // Module 8 (Celestial Sun-Path) states
  const [sunPathAngle, setSunPathAngle] = useState<number>(145);

  // Module 9 (Climate Domes) list and selection
  const [selectedDomeIndex, setSelectedDomeIndex] = useState<number>(0);
  const climateDomes = [
    { name: 'Cerulean Orchid Sanctuary', temp: '23.5 °C', moisture: '68%', bioSignal: 'Aura Stable' },
    { name: 'Sakura Petal Conservatory', temp: '21.0 °C', moisture: '55%', bioSignal: 'Rapid Bloom Warning' },
    { name: 'Indigo Dream Hot-house', temp: '27.4 °C', moisture: '82%', bioSignal: 'High Volatile Scent Emissions' }
  ];

  // Module 10 (Acoustic Vibrations) sliders
  const [manualResonanceHz, setManualResonanceHz] = useState<number>(432);
  const [acousticHarmonics, setAcousticHarmonics] = useState<number>(3);

  // Ref pointers for specialized canvases
  const backgroundDecorCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const loginFlowerCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const petalFluidCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const scentWaveCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const acousticVibeCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // 10 modules configurations mapped with magic keywords
  const modules: ModuleConfig[] = [
    {
      id: 'blossom-pulse',
      title: 'Blossom Pulse Node',
      subtitle: 'Turgor Diagnostics Engine',
      keyword: 'orchid',
      icon: '🌸',
      colorClass: 'from-pink-500/10 to-sky-400/10 hover:from-pink-500/20 hover:to-sky-400/20 border-pink-200/60 text-pink-700',
      description: 'Manage individual calibration nodes, analyze water-absorption stats and calibrate orchid registry variables.'
    },
    {
      id: 'petal-sim',
      title: '3D Petal Fluid Sphere',
      subtitle: 'Peony Cell Turgor Simulation',
      keyword: 'fluid',
      icon: '💧',
      colorClass: 'from-sky-500/10 to-indigo-400/10 hover:from-sky-500/20 hover:to-indigo-400/20 border-sky-200/60 text-sky-700',
      description: 'Play dynamic fluid simulation cell responses influenced directly by warmth index and moisture levels.'
    },
    {
      id: 'nursery-layout',
      title: 'Active Greenhouse Grid',
      subtitle: 'Nursery Physical Node Map',
      keyword: 'nursery',
      icon: '🗺️',
      colorClass: 'from-fuchsia-500/10 to-indigo-400/10 hover:from-fuchsia-500/20 hover:to-indigo-400/20 border-fuchsia-200/60 text-fuchsia-700',
      description: 'Design physical positions of bio-sensors, automated spray sprinklers, and soil sub-heaters on a grid.'
    },
    {
      id: 'growth-chronology',
      title: 'Growth Chronology',
      subtitle: 'Dynamic Stage Timelines',
      keyword: 'growth',
      icon: '📈',
      colorClass: 'from-pink-500/10 to-indigo-500/10 hover:from-pink-500/20 hover:to-indigo-500/20 border-pink-200/60 text-pink-700',
      description: 'Examine beautiful chronological stages of photosynthesized metrics from spore to full floral blossom. '
    },
    {
      id: 'diagnostic-dome',
      title: 'Botanical Sage Guidance',
      subtitle: 'Master Botanist Counselor',
      keyword: 'health',
      icon: '✨',
      colorClass: 'from-indigo-500/15 to-pink-500/15 hover:from-indigo-500/25 hover:to-pink-500/25 border-indigo-200/60 text-indigo-700',
      description: 'Consult directly with the server-side master botanist essence engine using Gemini to get tailor-made flora treatments.'
    },
    {
      id: 'voc-sensor',
      title: 'Scent VOC Wave Scanner',
      subtitle: 'Fragrance Ketone Analytics',
      keyword: 'scent',
      icon: '🍃',
      colorClass: 'from-teal-500/10 to-sky-400/10 hover:from-teal-500/20 hover:to-sky-400/20 border-teal-200/60 text-teal-700',
      description: 'Measure compound components like sweet Linalool and Myrcene scents using animated molecular wave patterns.'
    },
    {
      id: 'lifecycle-predictor',
      title: 'Hydration Forecast Core',
      subtitle: 'pH and Light Delta Projections',
      keyword: 'forecast',
      icon: '🔮',
      colorClass: 'from-violet-500/10 to-pink-400/10 hover:from-violet-500/20 hover:to-pink-400/20 border-violet-200/60 text-violet-700',
      description: 'Run alchemical predictive models to schedule custom soil flushes and track moisture projections.'
    },
    {
      id: 'solar-luminosity',
      title: 'Celestial Sun Dialer',
      subtitle: 'Luminosity Photomorphogenesis',
      keyword: 'light',
      icon: '☀️',
      colorClass: 'from-amber-500/10 to-pink-400/10 hover:from-amber-500/20 hover:to-pink-400/20 border-amber-200/60 text-amber-700',
      description: 'Simulate solar elevation index paths and compute instantaneous luxury index values vs target limits.'
    },
    {
      id: 'environment-matrix',
      title: 'Multi-Dome Chamber Hub',
      subtitle: 'Aura Presets & Control Room',
      keyword: 'dome',
      icon: '🛡️',
      colorClass: 'from-blue-500/10 to-purple-400/10 hover:from-blue-500/20 hover:to-purple-400/20 border-blue-200/60 text-sky-800',
      description: 'Switch between micro-climate zones representing Azure, Sakura, and Indigo botanical sanctuaries.'
    },
    {
      id: 'acoustic-vibrations',
      title: 'Bio-Acoustic Resonance',
      subtitle: 'Sap Frequency Generator',
      keyword: 'sound',
      icon: '🎵',
      colorClass: 'from-pink-600/10 to-indigo-500/10 hover:from-pink-600/20 hover:to-indigo-500/20 border-pink-300/60 text-pink-700',
      description: 'Synthesize bio-acoustic sap oscillation tones using the HTML5 Web Audio API soundscape synthesis module.'
    }
  ];

  // 1. Procedural Background Floral Canvas Particle system (Soft pink and sky blue floating petals with tiny flowers)
  useEffect(() => {
    const canvas = backgroundDecorCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let petals: Array<{ x: number; y: number; r: number; dx: number; dy: number; color: string; angle: number; rotSpeed: number }> = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Initial particles
    for (let i = 0; i < 40; i++) {
      const isBlue = Math.random() > 0.5;
      petals.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 6 + 4,
        dx: (Math.random() - 0.5) * 1.2,
        dy: Math.random() * 0.8 + 0.4,
        color: isBlue ? 'rgba(56, 189, 248, 0.25)' : 'rgba(244, 63, 94, 0.25)', // Sky blue or Rose pink
        angle: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.015
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Delicate micro-structured garden grid pattern
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.03)';
      ctx.lineWidth = 1;
      const step = 60;
      for (let x = 0; x < canvas.width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      petals.forEach((p) => {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);

        // Render delicate floral petal shape
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-p.r * 1.5, -p.r * 1.5, -p.r, p.r * 1.5, 0, p.r * 2);
        ctx.bezierCurveTo(p.r, p.r * 1.5, p.r * 1.5, -p.r * 1.5, 0, 0);
        
        ctx.fillStyle = p.color;
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.lineWidth = 0.5;
        ctx.stroke();

        ctx.restore();

        p.y += p.dy;
        p.x += p.dx + Math.sin(p.y / 40) * 0.3;
        p.angle += p.rotSpeed;

        if (p.y > canvas.height) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }
      });

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // 2. Login Page Canvas-rendered Blue Flower Bloom Sim
  useEffect(() => {
    const canvas = loginFlowerCanvasRef.current;
    if (!canvas || isAuthenticated) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let localFrame = 0;

    const renderBloom = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Outer ambient glowing pulse circle
      const pulseSize = 90 + Math.sin(localFrame * 0.03) * 15;
      ctx.beginPath();
      ctx.arc(cx, cy, pulseSize, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.06)';
      ctx.fill();

      // We draw 8 layered neon sky-blue petals sprouting corresponding to bloomRatio
      const petalCount = 8;
      const curBloomLength = 20 + bloomRatio * 75;
      const curBloomWidth = 10 + bloomRatio * 40;

      for (let i = 0; i < petalCount; i++) {
        const offsetAngle = (i * Math.PI * 2) / petalCount + Math.sin(localFrame * 0.01 + i) * 0.05;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(offsetAngle);

        ctx.beginPath();
        ctx.moveTo(0, 0);
        // Beautiful curve geometry
        ctx.bezierCurveTo(-curBloomWidth, -curBloomLength * 0.4, -curBloomWidth * 0.8, -curBloomLength, 0, -curBloomLength);
        ctx.bezierCurveTo(curBloomWidth * 0.8, -curBloomLength, curBloomWidth, -curBloomLength * 0.4, 0, 0);

        // Radiant sky-blue to royal-indigo gradient
        const petalGrad = ctx.createLinearGradient(0, 0, 0, -curBloomLength);
        petalGrad.addColorStop(0, 'rgba(186, 230, 253, 0.85)'); // light sky-blue
        petalGrad.addColorStop(0.6, 'rgba(56, 189, 248, 0.75)'); // bright sky-blue
        petalGrad.addColorStop(1, 'rgba(79, 70, 229, 0.9)');    // indigo

        ctx.fillStyle = petalGrad;
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.restore();
      }

      // Draw gorgeous inner pistil with yellow neon pollen seeds
      ctx.beginPath();
      ctx.arc(cx, cy, 14, 0, Math.PI * 2);
      const goldGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, 14);
      goldGrad.addColorStop(0, '#bae6fd'); // bright soft cyan
      goldGrad.addColorStop(1, '#0284c7'); // sky blue borders
      ctx.fillStyle = goldGrad;
      ctx.fill();

      // Individual micro-stamens
      for (let j = 0; j < 6; j++) {
        const angle = (j * Math.PI * 2) / 6 + (localFrame * 0.01);
        const radius = 18 + bloomRatio * 10;
        const sx = cx + Math.cos(angle) * radius;
        const sy = cy + Math.sin(angle) * radius;
        
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = 'rgba(14, 165, 233, 0.4)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(sx, sy, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#fde047'; // golden pollen heads
        ctx.fill();
      }

      localFrame++;
      animId = requestAnimationFrame(renderBloom);
    };

    renderBloom();
    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isAuthenticated, bloomRatio]);

  // 3. Module 2: 3D Petal Fluid Sphere Canvas simulation
  useEffect(() => {
    const canvas = petalFluidCanvasRef.current;
    if (!canvas || activeModule !== 'petal-sim') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let localFrame = 0;

    const renderPetals = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Drawing elegant morphing pink and blue chrysanthemum petals
      const heatFactor = petalWarmth / 100;
      const flowFactor = waterViscosity / 100;
      const freqFactor = oscillatingFrequency / 100;

      // Draw background cybernetic tracking ring
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.15)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, 130, 0, Math.PI * 2);
      ctx.stroke();

      for (let layer = 0; layer < 3; layer++) {
        const petalNum = 10 - layer * 2;
        const baseLength = 110 - layer * 30;
        const baseWidth = 50 - layer * 15;
        const waveScale = Math.sin(localFrame * 0.05 + layer) * (freqFactor * 20);

        for (let i = 0; i < petalNum; i++) {
          const rotationAngle = (i * Math.PI * 2) / petalNum + (localFrame * 0.005) * (layer + 1);
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(rotationAngle);

          ctx.beginPath();
          ctx.moveTo(0, 0);

          const curLength = baseLength + waveScale * heatFactor;
          const curWidth = baseWidth + flowFactor * 15;

          ctx.bezierCurveTo(-curWidth, -curLength * 0.3, -curWidth * 0.7, -curLength, 0, -curLength);
          ctx.bezierCurveTo(curWidth * 0.7, -curLength, curWidth, -curLength * 0.3, 0, 0);

          // Alternating stunning Pink and Sky Blue gradients
          const petalGrad = ctx.createLinearGradient(0, 0, 0, -curLength);
          if (layer % 2 === 0) {
            petalGrad.addColorStop(0, 'rgba(251, 113, 133, 0.9)'); // Rose Pink 400
            petalGrad.addColorStop(1, 'rgba(79, 70, 229, 0.9)');  // Deep Indigo
          } else {
            petalGrad.addColorStop(0, 'rgba(56, 189, 248, 0.85)'); // Pearl Sky Blue
            petalGrad.addColorStop(1, 'rgba(236, 72, 153, 0.8)');  // Hot Pink
          }

          ctx.fillStyle = petalGrad;
          ctx.fill();

          ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
          ctx.lineWidth = 0.8;
          ctx.stroke();

          ctx.restore();
        }
      }

      // Draw center core
      ctx.beginPath();
      ctx.arc(cx, cy, 20, 0, Math.PI * 2);
      const radGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, 20);
      radGrad.addColorStop(0, '#fef08a'); // gold core
      radGrad.addColorStop(1, '#bae6fd'); // sky blue rim
      ctx.fillStyle = radGrad;
      ctx.fill();

      localFrame++;
      animId = requestAnimationFrame(renderPetals);
    };

    renderPetals();
    return () => {
      cancelAnimationFrame(animId);
    };
  }, [activeModule, petalWarmth, waterViscosity, oscillatingFrequency]);

  // 4. Module 6: Scent VOC Waves Canvas rendering
  useEffect(() => {
    const canvas = scentWaveCanvasRef.current;
    if (!canvas || activeModule !== 'voc-sensor') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let localFrame = 0;

    const renderWaves = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;

      // Live grids
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.lineWidth = 0.5;
      for (let x = 0; x < w; x += 40) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 40) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      // Draw Wave 1: Rose Ketone (Pastel Pink Wave)
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(236, 72, 153, 0.85)'; // bright pink
      ctx.lineWidth = 3;
      for (let i = 0; i < w; i++) {
        const y = h/2 + Math.sin(i * 0.012 + localFrame * 0.04) * (roseKetoneValue * 0.5) + Math.cos(i * 0.02 + localFrame * 0.02) * 10;
        if (i === 0) ctx.moveTo(i, y);
        else ctx.lineTo(i, y);
      }
      ctx.stroke();

      // Draw Wave 2: Sweet Linalool (Sky Blue Wave)
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(14, 165, 233, 0.85)'; // sky blue
      ctx.lineWidth = 2.5;
      for (let i = 0; i < w; i++) {
        const y = h/2 + Math.cos(i * 0.008 - localFrame * 0.03) * (linaloolValue * 0.6) + Math.sin(i * 0.025 + localFrame * 0.05) * 8;
        if (i === 0) ctx.moveTo(i, y);
        else ctx.lineTo(i, y);
      }
      ctx.stroke();

      // Draw Pollen Floating Sparkles
      ctx.fillStyle = 'rgba(253, 224, 71, 0.6)';
      const count = Math.floor(pollenReleaseRate / 2) + 5;
      for (let k = 0; k < count; k++) {
        const px = (Math.sin(localFrame * 0.015 + k) * w * 0.45) + (w / 2);
        const py = ((localFrame * 0.5 + k * 35) % h);
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      localFrame++;
      animId = requestAnimationFrame(renderWaves);
    };

    renderWaves();
    return () => {
      cancelAnimationFrame(animId);
    };
  }, [activeModule, roseKetoneValue, linaloolValue, pollenReleaseRate]);

  // 5. Module 10: Acoustic Sap Oscillations Visualizer Canvas
  useEffect(() => {
    const canvas = acousticVibeCanvasRef.current;
    if (!canvas || activeModule !== 'acoustic-vibrations') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let localFrame = 0;

    const renderOsc = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;

      // Royal Blue & Pink grid coordinate backplate
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.1)';
      ctx.lineWidth = 0.5;
      for (let x = 0; x < w; x += 30) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 30) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      // Drawing harmonic frequency curves overlay
      ctx.beginPath();
      ctx.strokeStyle = audioPlaying ? 'rgba(79, 70, 229, 0.9)' : 'rgba(14, 165, 233, 0.4)'; // Indigo or Sky Blue
      ctx.lineWidth = 3.5;

      const scaleAmp = audioPlaying ? 50 : 15;

      for (let i = 0; i < w; i++) {
        let waveCombined = 0;
        // Composite Fourier harmonics based on acousticHarmonics slider
        for (let harm = 1; harm <= acousticHarmonics; harm++) {
          const mult = harm;
          const phaseDir = harm % 2 === 0 ? 1 : -1;
          waveCombined += Math.sin((i * 0.005 * mult) + phaseDir * localFrame * 0.035) * (scaleAmp / mult);
        }
        
        const y = (h / 2) + waveCombined;
        if (i === 0) ctx.moveTo(i, y);
        else ctx.lineTo(i, y);
      }
      ctx.stroke();

      localFrame += audioPlaying ? (manualResonanceHz / 180) : 0.04;
      animId = requestAnimationFrame(renderOsc);
    };

    renderOsc();
    return () => {
      cancelAnimationFrame(animId);
    };
  }, [activeModule, audioPlaying, manualResonanceHz, acousticHarmonics]);

  // Simulated Email Login Authentication action
  const handleAuthorizeEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userEmail.includes('@') || userEmail.length < 5) {
      setAuthError('Please enter a valid telemetry analyst email address.');
      return;
    }
    setAuthError('');
    setAuthLoading(true);

    // Beautiful procedural sound chime
    try {
      const osc = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscNode = osc.createOscillator();
      const gainNode = osc.createGain();
      oscNode.connect(gainNode);
      gainNode.connect(osc.destination);
      oscNode.frequency.setValueAtTime(587.33, osc.currentTime); // D5
      gainNode.gain.setValueAtTime(0.05, osc.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, osc.currentTime + 0.6);
      oscNode.start();
      oscNode.stop(osc.currentTime + 0.6);
    } catch (err) {}

    setTimeout(() => {
      setAuthLoading(false);
      setIsAuthenticated(true);
    }, 1200);
  };

  // Magic Keyword Gateway portal logic
  const handleKeywordEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const query = magicQuery.trim().toLowerCase();
    if (!query) return;

    // Find if keyword fits any of our modules
    const matchedIdx = modules.findIndex((m) => m.keyword === query || m.title.toLowerCase().includes(query));
    if (matchedIdx !== -1) {
      const matched = modules[matchedIdx];
      setMagicQuery('');
      setCurrentChamberIdx(matchedIdx);
      setMagicFeedback(`✨ Magic keyword matches "${matched.title}"! Opening 3D Doorway...`);
      setDoorState('open');
      playSynthesizerNote(523.25, 0.35); // ascending notes
      setTimeout(() => playSynthesizerNote(659.25, 0.35), 180);
      
      setTimeout(() => {
        setMagicFeedback('');
        triggerModuleTransition(matched.id);
      }, 850);
    } else {
      setMagicFeedback('❌ Unrecognized doorway frequency. Try keywords like "orchid", "fluid", "nursery", "growth", "health", or "scent".');
      setTimeout(() => setMagicFeedback(''), 4000);
    }
  };

  // Specialized AI Botanist Chat API interface (incorporating server-side proxies)
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const userMsg = chatInput.trim();
    if (!userMsg) return;

    const userBubble = { sender: 'user' as const, text: userMsg, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setChatMessages((prev) => [...prev, userBubble]);
    setChatInput('');
    setChatLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, language: language })
      });
      const data = await response.json();
      
      const responseText = data.text || 'The alchemical API was unable to synthesize a response. Check your GEMINI_API_KEY connection.';
      const lilyBubble = { 
        sender: 'lily' as const, 
        text: responseText, 
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      };
      
      setChatMessages((prev) => [...prev, lilyBubble]);
    } catch (err) {
      setChatMessages((prev) => [
        ...prev, 
        { 
          sender: 'lily', 
          text: 'Offline matrix fallback: PhytoLily signals show hydration levels are stable, but my neural link is offline. Please bind GEMINI_API_KEY inside the Secrets panel.', 
          timestamp: 'Just now' 
        }
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  // Soundscape audio helper
  const playSynthesizerNote = (frequency: number, duration: number = 0.5) => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = audioCtxRef.current || new AudioContextClass();
      if (!audioCtxRef.current) audioCtxRef.current = ctx;

      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      const biquadFilter = ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      
      biquadFilter.type = 'lowpass';
      biquadFilter.frequency.setValueAtTime(1000, ctx.currentTime);

      gainNode.gain.setValueAtTime(0.08, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc.connect(biquadFilter);
      biquadFilter.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (err) {}
  };

  // Interactive state trigger transitions
  const triggerModuleTransition = (target: ModuleID | 'core') => {
    if (target === activeModule) return;
    setIsTransitioning(true);
    setTransitionTarget(target);
    
    // Play light transition sound
    playSynthesizerNote(440, 0.4);
    setTimeout(() => playSynthesizerNote(587.33, 0.5), 150);

    setTimeout(() => {
      setActiveModule(target);
      setIsTransitioning(false);
    }, 850);
  };

  // Quick Action methods for Module 1
  const handleAddNewBloom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBloomName.trim()) return;
    setCalibratedBlooms([
      ...calibratedBlooms,
      {
        id: 'b-' + Date.now(),
        name: newBloomName,
        health: Math.floor(Math.random() * 20) + 80,
        ph: Number((Math.random() * 1.5 + 5.5).toFixed(1)),
        temp: Number((Math.random() * 5 + 20).toFixed(1)),
        color: newBloomType.includes('Cerulean') ? 'text-sky-500' : 'text-pink-500'
      }
    ]);
    setNewBloomName('');
    playSynthesizerNote(659.25, 0.3); // Accent
  };

  const handleRemoveBloom = (id: string) => {
    setCalibratedBlooms(calibratedBlooms.filter(b => b.id !== id));
    playSynthesizerNote(293.66, 0.2); // Low frequency response
  };

  // Server-side diagnosis trigger for Module 5
  const handleGetAuraDiagnosis = async () => {
    setDiagnosisPending(true);
    setDiagnosticCure('');
    try {
      const response = await fetch('/api/diagnose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plantName: customSubject || 'Sky Blue Orchid Hybrid',
          condition: symptomSelection,
          details: extraAnomalies || 'Calibrating via active celestial sun dial photomorphogenesis.',
          language: language
        })
      });
      const data = await response.json();
      if (data.error) {
        setDiagnosticCure(`Expert Diagnostics system bypass offline: ${data.error}`);
      } else {
        setDiagnosticCure(data.result);
      }
    } catch (err: any) {
      setDiagnosticCure(`Connection Fault: ${err.message || 'Offline node fallback. Please place your API keys.'}`);
    } finally {
      setDiagnosisPending(false);
    }
  };

  // Module Grid Layout interactions (Module 3)
  const handleGridClick = (r: number, c: number) => {
    const existingIndex = nurseryGrid.findIndex((node) => node.row === r && node.col === c);
    if (existingIndex > -1) {
      setNurseryGrid(nurseryGrid.filter((_, idx) => idx !== existingIndex));
      playSynthesizerNote(261.63, 0.15);
    } else {
      setNurseryGrid([...nurseryGrid, { id: 'g-' + Date.now(), row: r, col: c, type: activeTileType }]);
      playSynthesizerNote(523.25, 0.15);
    }
  };

  return (
    <div id="phyto-deck-view" className="min-h-screen relative font-sans text-neutral-800 overflow-x-hidden bg-sky-50/30 selection:bg-pink-100 selection:text-indigo-900 selection:font-bold">
      
      {/* Absolute Beautiful Canvas for floating garden petals */}
      <canvas 
        ref={backgroundDecorCanvasRef} 
        id="garden-background-canvas"
        className="absolute inset-0 pointer-events-none z-0" 
      />

      {/* Global 3D slide curtain portal transition animation layout */}
      <div 
        id="quantum-portal-cover"
        className={`fixed inset-0 bg-gradient-to-tr from-indigo-900 via-sky-900 to-pink-500 z-50 flex flex-col items-center justify-center transition-all duration-700 ease-out pointer-events-none ${
          isTransitioning 
            ? 'opacity-100 scale-100 translate-y-0' 
            : 'opacity-0 scale-95 pointer-events-none translate-y-full'
        }`}
      >
        <div className="text-center p-12 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl">
          <div className="w-20 h-20 mx-auto mb-6 relative animate-spin duration-[5000ms]">
            <div className="absolute inset-0 border-2 border-dashed border-sky-300 rounded-full"></div>
            <div className="absolute inset-3 bg-gradient-to-tr from-sky-450 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
              <Sparkles className="w-8 h-8 text-white animate-pulse" />
            </div>
          </div>
          <h2 className="text-3xl font-black text-white tracking-tight">Accessing Bio-Dome Chamber</h2>
          <p className="text-xs text-sky-200 mt-2 max-w-xs uppercase tracking-widest font-mono">
            {transitionTarget === 'core' ? 'Aligning Core Deck Hub' : `TUNNELING TO ${transitionTarget}`}
          </p>
        </div>
      </div>

      {/* VIEW A: EMAIL INITIAL LOGIN AUTH PAGE */}
      {!isAuthenticated ? (
        <div id="auth-layer" className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4 md:p-8 bg-gradient-to-tr from-yellow-100/40 via-green-100/35 via-sky-100/35 to-pink-100/35">
          
          <div className="w-full max-w-5xl bg-white/75 backdrop-blur-3xl p-6 md:p-8 rounded-[48px] border border-pink-200/40 shadow-2xl relative overflow-hidden animate-fade-in animate-pulse-gentle">
            
            {/* Ambient blurry colored background circles */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-yellow-200/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-pink-200/20 rounded-full blur-3xl pointer-events-none" />
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              {/* Left Column: Playful Cartoons Zone */}
              <div className="md:col-span-6 flex flex-col justify-center space-y-4">
                <div className="text-center md:text-left">
                  <span className="px-3 py-1 bg-yellow-300 text-amber-950 text-[10px] font-black uppercase tracking-widest rounded-full shadow-sm border border-yellow-400 select-none animate-bounce" style={{ display: 'inline-block' }}>
                    🌟 Cartoon Play-Zone Welcome Palace 🌟
                  </span>
                  <h3 className="text-2xl font-serif font-black text-neutral-800 mt-2 tracking-tight">
                    Happy Jumping Citizens
                  </h3>
                  <p className="text-[11px] text-neutral-500 font-bold uppercase tracking-wider mb-4">
                    Tap us to watch us spring alive and play music!
                  </p>
                </div>
                
                <CartoonBuddies onPlaySound={playSynthesizerNote} />
              </div>

              {/* Right Column: Portal Access & Bloom Magic */}
              <div className="md:col-span-6 flex flex-col items-center bg-white/60 p-6 md:p-8 rounded-[36px] border border-sky-100/50 shadow-md">
                
                {/* Language Selector Pill */}
                <div className="flex gap-1.5 p-1.5 bg-sky-100/80 backdrop-blur-md rounded-full mb-6 border border-sky-200/30">
                  {languagesList.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        setLanguage(lang.code);
                        playSynthesizerNote(523.25, 0.25);
                      }}
                      className={`px-3.5 py-1 text-[11px] font-black rounded-full transition-all cursor-pointer ${
                        language === lang.code
                          ? 'bg-gradient-to-r from-pink-500 to-sky-500 text-white shadow-md'
                          : 'text-sky-900/80 hover:bg-white/60 hover:text-sky-950'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>

                <div className="text-center mb-6">
                  <h2 className="text-2xl font-serif font-black text-neutral-800 tracking-tight">
                    {t.title}
                  </h2>
                  <p className="text-xs text-neutral-500 mt-1 uppercase tracking-wider font-semibold">
                    {t.byline}
                  </p>
                </div>

                {/* Interlaced Blooming Blue Flower Canvas view */}
                <div className="w-48 h-48 relative rounded-3xl bg-sky-100/40 border border-sky-100/60 shadow-inner mb-4 flex items-center justify-center overscroll-contain">
                  <canvas
                    ref={loginFlowerCanvasRef}
                    width={200}
                    height={200}
                    className="w-full h-full block animate-pulse-gentle"
                  />
                  <div className="absolute bottom-2 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-bold text-sky-700 border border-sky-100">
                    Interactive Shimmer Bloom
                  </div>
                </div>

                {/* Slider to bloom flower on the login page in real-time */}
                <div className="w-full space-y-2 mb-6">
                  <div className="flex justify-between text-xs font-bold text-sky-800 uppercase tracking-wide">
                    <span>{t.bloomProgress}</span>
                    <span>{(bloomRatio * 100).toFixed(0)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="1.0"
                    step="0.01"
                    value={bloomRatio}
                    onChange={(e) => {
                      setBloomRatio(Number(e.target.value));
                      playSynthesizerNote(300 + Number(e.target.value) * 300, 0.08);
                    }}
                    className="w-full accent-pink-500 bg-sky-100 cursor-ew-resize rounded-lg"
                  />
                </div>

                {/* Form */}
                <form onSubmit={handleAuthorizeEmail} className="w-full space-y-4">
                  <div>
                    <label className="block text-xs font-black text-sky-950 uppercase tracking-widest mb-1.5 ml-1">
                      {t.emailAuth}
                    </label>
                    <input 
                      type="email"
                      required
                      placeholder="e.g. botanist@phyto.land"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      className="w-full px-5 py-3.5 rounded-2xl border border-sky-200 bg-white/90 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 text-neutral-800 font-medium placeholder:text-neutral-400"
                    />
                  </div>

                  {authError && (
                    <p className="text-xs text-rose-500 font-bold flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4" /> {authError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full py-4 bg-gradient-to-r from-yellow-400 via-green-400 via-sky-450 to-pink-500 hover:opacity-95 text-white font-bold rounded-2xl text-xs tracking-wider uppercase shadow-lg transition-all transform active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Lock className="w-4 h-4" />
                    {authLoading ? t.verifyingAura : t.enterDoorway}
                  </button>
                </form>

                <span className="text-[9px] text-neutral-400 font-semibold mt-4 uppercase tracking-wider text-center">
                  {t.securingTitle}
                </span>

              </div>

            </div>

          </div>
        </div>
      ) : (

        /* VIEW B: CORE APPLICATION INTERFACE */
        <div id="application-deck" className="relative z-10 flex min-h-screen">
          
          {/* Main Console Area */}
          <div className="flex-1 flex flex-col min-w-0">
            
            {/* Elegant Header */}
            <header className="px-6 py-6 border-b border-pink-100 bg-white/40 backdrop-blur-md flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="p-3 bg-gradient-to-tr from-sky-450 to-pink-500 rounded-2xl text-white shadow-md shadow-sky-100 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-pink-200 animate-pulse" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black uppercase text-indigo-600 tracking-widest bg-sky-100 px-2.5 py-1 rounded-full flex items-center gap-1.5 select-none">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                      <span>{language === 'en' ? 'Sunny Garden Palace Online' : language === 'ta' ? 'அரண்மனை ஆன்லைன்' : language === 'hi' ? 'महल ऑनलाइन' : 'ప్యాలెస్ ఆన్‌లైన్'}</span>
                    </span>
                    <span className="text-[9px] font-black uppercase text-pink-600 tracking-widest bg-pink-100 px-3 py-0.5 rounded-full">
                      {t.analyst.toUpperCase()}: {userEmail}
                    </span>
                  </div>
                  <h1 className="text-2xl font-serif font-black text-neutral-800 tracking-tight">
                    {t.title}
                  </h1>
                </div>
              </div>

              {/* Central controls */}
              <div className="flex flex-wrap items-center gap-3">
                {/* Language Switcher Dropdown */}
                <div className="flex items-center gap-1.5 bg-white/85 border border-pink-200/60 px-3.5 py-2 rounded-full shadow-sm hover:border-pink-300 transition-all">
                  <Globe className="w-3.5 h-3.5 text-sky-500 animate-spin duration-[15s]" />
                  <select
                    value={language}
                    onChange={(e) => {
                      setLanguage(e.target.value as any);
                      playSynthesizerNote(523.25, 0.2); // sweet feedback tone
                    }}
                    className="bg-transparent border-none text-[11px] font-black uppercase text-neutral-750 focus:outline-none cursor-pointer pr-1"
                  >
                    {languagesList.map((lang) => (
                      <option key={lang.code} value={lang.code} className="text-neutral-800 font-bold">
                        {lang.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Audio control */}
                <button
                  onClick={() => {
                    setAudioPlaying(!audioPlaying);
                    playSynthesizerNote(392); // pitch feedback
                  }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-[11px] font-extrabold tracking-wide uppercase transition-all shadow-sm border cursor-pointer ${
                    audioPlaying 
                      ? 'bg-gradient-to-r from-sky-500 to-indigo-500 border-sky-400 text-white shadow-sky-200' 
                      : 'bg-white/80 border-sky-200 text-sky-800 hover:bg-sky-50'
                  }`}
                >
                  {audioPlaying ? <Volume2 className="w-3.5 h-3.5 animate-bounce" /> : <VolumeX className="w-3.5 h-3.5" />}
                  {audioPlaying ? `${t.subsonics}: Play` : t.muted}
                </button>

                {/* Right chat panel toggle */}
                <button
                  onClick={() => setIsChatOpen(!isChatOpen)}
                  className={`px-4 py-2.5 rounded-full text-[11px] font-extrabold tracking-wide uppercase transition-all shadow-sm border cursor-pointer ${
                    isChatOpen 
                      ? 'bg-gradient-to-r from-pink-500 to-indigo-500 border-pink-400 text-white' 
                      : 'bg-white/80 border-pink-200 text-pink-800 hover:bg-pink-50'
                  }`}
                >
                  💬 {t.aiAssist}: {isChatOpen ? 'Visible' : 'Hidden'}
                </button>
              </div>
            </header>

            {/* Central content container */}
            <div className="flex-1 p-6 md:p-8">

              {/* UNIVERSAL MAGIC KEYWORD GATEWAY CONTROLLER */}
              <div className="max-w-4xl mx-auto mb-10 transition-all transform hover:scale-[1.01] duration-500">
                <div className="bg-gradient-to-r from-pink-300/15 via-sky-300/20 to-indigo-400/20 backdrop-blur-xl p-7 rounded-[32px] border-2 border-dashed border-sky-300/60 relative overflow-hidden shadow-lg shadow-sky-100/50 animate-[bounce_10s_infinite_ease-in-out]">
                  
                  {/* Magical Glowing Underlays */}
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-300/30 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
                  <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-sky-300/30 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
                  
                  {/* Floating Magic Stars Icons Background Decorative */}
                  <div className="absolute top-2 left-1/4 text-pink-400/30 text-base animate-bounce duration-[4000ms] pointer-events-none">✦</div>
                  <div className="absolute top-8 right-1/3 text-sky-400/35 text-xs animate-ping duration-[3500ms] pointer-events-none">✦</div>
                  <div className="absolute bottom-3 right-1/4 text-indigo-400/30 text-lg animate-bounce duration-[6200ms] pointer-events-none">🌸</div>

                  <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="space-y-1.5 text-center md:text-left">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-gradient-to-r from-pink-500 via-indigo-500 to-sky-500 text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-md animate-pulse">
                        <Sparkles className="w-3.5 h-3.5 animate-spin duration-[4000ms]" /> {t.magicKeyTitle}
                      </span>
                      <h3 className="text-xl font-serif font-black text-indigo-950 mt-1 tracking-tight leading-snug">
                        {t.magicKeySub}
                      </h3>
                      <p className="text-xs text-indigo-900/70 max-w-lg font-medium leading-relaxed">
                        {t.magicKeyHelp}
                      </p>
                    </div>

                    <form onSubmit={handleKeywordEntry} className="w-full md:w-auto relative flex items-center">
                      <div className="absolute left-4 text-sky-500 pointer-events-none">
                        <Key className="w-4 h-4 animate-pulse" />
                      </div>
                      <input 
                        type="text"
                        placeholder={t.placeholderKeyword}
                        value={magicQuery}
                        onChange={(e) => setMagicQuery(e.target.value)}
                        className="w-full md:w-72 pl-11 pr-12 py-3.5 rounded-2xl border-2 border-sky-200/80 focus:outline-none focus:border-pink-400/80 text-xs bg-white/95 font-bold text-neutral-800 placeholder:text-neutral-400 focus:ring-4 focus:ring-pink-100 transition-all shadow-inner"
                      />
                      <button 
                        type="submit"
                        className="absolute right-2 p-2 bg-gradient-to-r from-pink-500 to-indigo-500 hover:from-pink-600 hover:to-indigo-600 text-white rounded-xl transition-all shadow-md active:scale-95 cursor-pointer flex items-center justify-center"
                      >
                        <Search className="w-4 h-4" />
                      </button>
                    </form>
                  </div>

                  {magicFeedback && (
                    <div className="mt-4 p-3 bg-white/95 border-2 border-emerald-100 rounded-2xl text-xs font-bold text-indigo-950 transition-all text-center animate-fade-in shadow-inner flex items-center justify-center gap-2">
                      <span className="animate-spin text-sm">✨</span> {magicFeedback}
                    </div>
                  )}
                </div>
              </div>


              {/* -------------------- VIEW B.1: CENTRAL DASHBOARD CORE -------------------- */}
              {activeModule === 'core' ? (
                <div id="deck-core-view" className="max-w-6xl mx-auto space-y-10 animate-fade-in">
                  
                  {/* Hero Information */}
                  <div className="p-8 md:p-10 bg-gradient-to-r from-sky-400/90 via-pink-400/70 to-indigo-600/95 text-white rounded-[36px] border border-white/20 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
                    <div className="relative z-10 max-w-3xl">
                      <span className="px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-wider text-white border border-white/30 inline-block mb-4">
                        PRO CYBERNETIC BOTANIST ENVIRONMENT
                      </span>
                      <h2 className="text-3xl md:text-5xl font-serif font-black tracking-tight leading-tight">
                        {t.welcomeTitle}
                      </h2>
                      <p className="mt-4 text-sm md:text-base text-sky-100 font-medium leading-relaxed">
                        {t.welcomeDesc}
                      </p>

                      <div className="mt-7 flex flex-wrap gap-3">
                        <span className="px-3.5 py-2 bg-black/10 rounded-xl text-xs font-bold border border-white/10 flex items-center gap-1.5 backdrop-blur-sm">
                          🌸 {t.modulesTen}
                        </span>
                        <span className="px-3.5 py-2 bg-black/10 rounded-xl text-xs font-bold border border-white/10 flex items-center gap-1.5 backdrop-blur-sm">
                          💎 {t.interactive3d}
                        </span>
                        <span className="px-3.5 py-2 bg-black/10 rounded-xl text-xs font-bold border border-white/10 flex items-center gap-1.5 backdrop-blur-sm">
                          🌌 {t.geminiBot}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Modules grid lists */}
                  <div className="space-y-6">
                    <div className="flex items-center justify-between px-2">
                      <h3 className="text-xl font-serif font-black text-neutral-800 flex items-center gap-2">
                        <Compass className="w-5 h-5 text-indigo-500 animate-spin duration-[8s]" />
                        {t.exploreChambers}
                      </h3>
                      <span className="text-xs font-bold text-sky-700 bg-sky-100/50 px-3 py-1 rounded-full border border-sky-200">
                        {t.selectChamber}
                      </span>
                    </div>

                    <div className="space-y-8 bg-white/45 backdrop-blur-xl p-6 md:p-8 rounded-[36px] border border-pink-100 shadow-xl max-w-4xl mx-auto">
                      
                      {/* Chamber Selector Header */}
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-dotted border-indigo-150 pb-5">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-black text-rose-500 bg-rose-50 border border-rose-200 px-3.5 py-1 rounded-full uppercase tracking-wider font-mono">
                            Chamber {currentChamberIdx + 1} of 10
                          </span>
                          <span className="text-xs font-mono font-black text-indigo-400 uppercase tracking-widest bg-sky-50 px-3 py-1 rounded-full">
                            KEYWORD: {modules[currentChamberIdx].keyword.toUpperCase()}
                          </span>
                        </div>
                        
                        {/* Selector Controls */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setDoorState('closed');
                              playSynthesizerNote(349.23, 0.15); // soft click
                              setCurrentChamberIdx((prev) => (prev - 1 + modules.length) % modules.length);
                            }}
                            className="w-10 h-10 rounded-full bg-white hover:bg-neutral-50 shadow border border-pink-200 flex items-center justify-center text-indigo-700 font-bold hover:scale-105 transition-all text-sm cursor-pointer"
                            title="Previous Chamber"
                          >
                            ◀
                          </button>
                          
                          <button
                            onClick={() => {
                              setDoorState('closed');
                              playSynthesizerNote(392, 0.15); // soft click
                              setCurrentChamberIdx((prev) => (prev + 1) % modules.length);
                            }}
                            className="w-10 h-10 rounded-full bg-white hover:bg-neutral-50 shadow border border-pink-200 flex items-center justify-center text-indigo-700 font-bold hover:scale-105 transition-all text-sm cursor-pointer"
                            title="Next Chamber"
                          >
                            ▶
                          </button>
                        </div>
                      </div>

                      {/* 3D Double Door Viewport */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        
                        {/* Left Column: Mini Mario Botanist Supporter and description */}
                        <div className="lg:col-span-5 space-y-5 flex flex-col items-center lg:items-start text-center lg:text-left">
                          
                          {/* Mini Mario Botanist Cartoony walking supporter */}
                          <div id="mario-botanist-avatar-zone" className="flex items-center gap-2 group">
                            <WalkingMario />
                            <div className="bg-white border border-pink-150/80 p-3 rounded-2xl shadow-sm relative max-w-xs animate-[bounce_6s_infinite_ease-in-out]">
                              {/* Speech bubble pointer arrow */}
                              <div className="absolute left-[-6px] top-6 w-3 h-3 bg-white border-l border-b border-pink-150/80 rotate-45"></div>
                              <h6 className="text-[10px] font-black text-rose-600 tracking-widest uppercase">Mini Mario Botanist 🌟</h6>
                              <p className="text-[11px] font-bold text-neutral-600 mt-1 leading-relaxed">
                                {language === 'te' 
                                  ? `పువ్వులను వికసింపజేయడానికి 'ENTER CHAMBER' క్లిక్ చేయండి!` 
                                  : language === 'ta'
                                  ? `கதவைத் திறக்க 'ENTER CHAMBER' என்பதை அழுத்தவும்!`
                                  : language === 'hi'
                                  ? `'ENTER CHAMBER' बटन दबाकर जादू महसूस करें!`
                                  : `Welcome! Press 'Enter Chamber' or enter mystical portal key to slide open this door!`}
                              </p>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <h4 className="text-2xl font-serif font-black text-indigo-950 tracking-tight flex items-center gap-2 justify-center lg:justify-start">
                              <span>{modules[currentChamberIdx].icon}</span> {modules[currentChamberIdx].title}
                            </h4>
                            <p className="text-xs font-bold text-pink-600 tracking-wide uppercase">
                              {modules[currentChamberIdx].subtitle}
                            </p>
                            <p className="text-xs text-neutral-500 leading-relaxed font-semibold">
                              {modules[currentChamberIdx].description}
                            </p>
                          </div>
                        </div>

                        {/* Right Column: 3D Folding Door Sandbox Theatre */}
                        <div className="lg:col-span-7 flex flex-col items-center">
                          <div 
                            id="portal-door-theater"
                            className="relative w-full max-w-sm h-80 bg-slate-900 rounded-[32px] border-4 border-indigo-150 shadow-2xl overflow-hidden relative flex items-center justify-center group"
                            style={{ perspective: '1200px' }}
                          >
                            
                            {/* Inside Preview Glowing Floral Sanctuary */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-sky-455 via-indigo-950 to-pink-500 flex flex-col items-center justify-center p-6 text-center z-0">
                              <span className="text-5xl animate-bounce duration-[1500ms]">{modules[currentChamberIdx].icon}</span>
                              <h5 className="text-white text-base font-black mt-3 tracking-wide">{modules[currentChamberIdx].title}</h5>
                              <p className="text-[9px] text-sky-200 mt-1 uppercase tracking-widest font-mono">AUTHORIZED GATE SECTOR SECURED</p>
                            </div>

                            {/* LEFT DOUBLE FOLDING DOOR PANEL */}
                            <div 
                              className={`absolute top-0 left-0 w-1/2 h-full bg-gradient-to-b from-indigo-900 via-slate-900 to-indigo-950 border-r border-amber-400 p-4 transition-all duration-[1000ms] flex flex-col justify-between items-end z-25 ${
                                doorState === 'open' ? 'animate-door-left pointer-events-none' : ''
                              }`}
                              style={{ transformStyle: 'preserve-3d' }}
                            >
                              <div className="w-1.5 h-16 bg-gradient-to-b from-amber-300 to-amber-500 rounded-l-md absolute right-0 top-1/2 -translate-y-1/2 shadow-lg border-l border-amber-200"></div>
                              <div className="w-full h-full border-2 border-dashed border-pink-400/25 rounded-2xl flex items-center justify-center opacity-70">
                                <span className="text-5xl opacity-45 select-none transform rotate-12 group-hover:scale-110 transition-transform">🌸</span>
                              </div>
                            </div>

                            {/* RIGHT DOUBLE FOLDING DOOR PANEL */}
                            <div 
                              className={`absolute top-0 right-0 w-1/2 h-full bg-gradient-to-b from-indigo-900 via-slate-900 to-indigo-950 border-l border-amber-400 p-4 transition-all duration-[1000ms] flex flex-col justify-between items-start z-25 ${
                                doorState === 'open' ? 'animate-door-right pointer-events-none' : ''
                              }`}
                              style={{ transformStyle: 'preserve-3d' }}
                            >
                              <div className="w-1.5 h-16 bg-gradient-to-b from-amber-300 to-amber-500 rounded-r-md absolute left-0 top-1/2 -translate-y-1/2 shadow-lg border-r border-amber-200"></div>
                              <div className="w-full h-full border-2 border-dashed border-sky-400/25 rounded-2xl flex items-center justify-center opacity-70">
                                <span className="text-5xl opacity-45 select-none transform -rotate-12 group-hover:scale-110 transition-transform">✨</span>
                              </div>
                            </div>

                            {/* Ambient Marquee light glowing ring */}
                            <div className="absolute inset-2 border border-white/5 pointer-events-none z-30 rounded-[24px]"></div>
                          </div>

                          {/* Portal Trigger */}
                          <button
                            onClick={() => {
                              playSynthesizerNote(523.25, 0.35); // ascending notes
                              setTimeout(() => playSynthesizerNote(659.25, 0.35), 180);
                              setTimeout(() => playSynthesizerNote(783.99, 0.45), 360);
                              setDoorState('open');
                              setTimeout(() => {
                                triggerModuleTransition(modules[currentChamberIdx].id);
                              }, 850);
                            }}
                            className="mt-6 px-10 py-4 bg-gradient-to-r from-sky-400 via-indigo-500 to-pink-500 hover:opacity-95 text-white text-xs font-black tracking-widest uppercase rounded-full shadow-lg hover:shadow-indigo-205/30 transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2"
                          >
                            🚪 {doorState === 'open' ? 'Opening Portal Way...' : 'Enter Chamber Portal'}
                          </button>
                        </div>

                      </div>

                    </div>
                  </div>

                </div>
              ) : (
                /* -------------------- VIEW B.2: ACTIVE CHAMBERS (10 SPECIFIC MODULES) -------------------- */
                <div id="chamber-container" className="max-w-5xl mx-auto animate-fade-in relative z-10">
                  
                  {/* Global return block */}
                  <div className="mb-6 flex flex-col md:flex-row gap-3 justify-between items-center bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-sky-100">
                    <button 
                      onClick={() => {
                        setDoorState('closed');
                        triggerModuleTransition('core');
                      }}
                      className="inline-flex items-center gap-2 text-xs font-bold text-indigo-700 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 border border-indigo-250 px-4 py-2 rounded-full cursor-pointer transition-all self-stretch justify-center md:self-auto"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back to Main Core Portal
                    </button>
                    
                    {/* Back-to-Back Sequential Module Tunnelers */}
                    {(() => {
                      const activeIdx = modules.findIndex((m) => m.id === activeModule);
                      if (activeIdx === -1) return null;
                      const prevChamber = modules[(activeIdx - 1 + modules.length) % modules.length];
                      const nextChamber = modules[(activeIdx + 1) % modules.length];
                      return (
                        <div className="flex items-center gap-2.5">
                          <button
                            onClick={() => {
                              const prevIdx = (activeIdx - 1 + modules.length) % modules.length;
                              setCurrentChamberIdx(prevIdx);
                              triggerModuleTransition(prevChamber.id);
                            }}
                            className="inline-flex items-center gap-1 text-[11px] font-black uppercase text-indigo-700 bg-pink-100 hover:bg-pink-150 border border-pink-250 px-3.5 py-1.5 rounded-full transition-all cursor-pointer"
                            title={`Slide to ${prevChamber.title}`}
                          >
                            ◀ Back {prevChamber.icon}
                          </button>
                          
                          <span className="text-[11px] font-black text-rose-600 bg-rose-50 border border-rose-200/50 px-4 py-1.5 rounded-full shadow-inner tracking-widest font-mono uppercase">
                            Chamber {activeIdx + 1} of 10
                          </span>

                          <button
                            onClick={() => {
                              const nextIdx = (activeIdx + 1) % modules.length;
                              setCurrentChamberIdx(nextIdx);
                              triggerModuleTransition(nextChamber.id);
                            }}
                            className="inline-flex items-center gap-1 text-[11px] font-black uppercase text-indigo-700 bg-sky-100 hover:bg-sky-150 border border-sky-250 px-3.5 py-1.5 rounded-full transition-all cursor-pointer"
                            title={`Slide to ${nextChamber.title}`}
                          >
                            Next {nextChamber.icon} ▶
                          </button>
                        </div>
                      );
                    })()}
                    
                    <span className="text-xs font-mono font-bold text-neutral-500 uppercase bg-slate-50 border px-3.5 py-1.5 rounded-xl hidden md:inline-block">
                      CHAMBER DOOR ID: <span className="text-pink-600 font-black">{activeModule.toUpperCase()}</span>
                    </span>
                  </div>


                  {/* Sproutley, the Animated Disney Seedling Wizard Cartoon Specialist */}
                  <div className="mb-8 p-5 bg-gradient-to-r from-pink-100/80 via-white/90 to-sky-100/80 rounded-[28px] border border-pink-200/80 shadow-md relative overflow-hidden flex flex-col sm:flex-row items-center gap-5 backdrop-blur-md transition-all duration-505 hover:shadow-lg animate-[bounce_8s_infinite_ease-in-out]">
                    
                    {/* Glowing golden-yellow stars and pink blossom highlights */}
                    <div className="absolute top-2 right-4 text-xs select-none animate-ping text-pink-400">✧</div>
                    <div className="absolute bottom-2 left-6 text-sm select-none animate-bounce text-sky-400">✦</div>
                    <div className="absolute top-1/2 left-3 text-xs select-none animate-pulse text-amber-400">🌟</div>

                    {/* Sproutley Cartoon Body Renderer */}
                    <div className="relative w-20 h-20 flex-shrink-0 animate-[pulse_3s_infinite_ease-in-out]">
                      {/* Magical outer neon cyan shadow circle */}
                      <div className="absolute inset-0.5 bg-gradient-to-tr from-sky-400 to-pink-400 rounded-full blur-sm opacity-60"></div>
                      
                      {/* Sproutley's Face (Soft pink/light Sky Blue gradient) */}
                      <div className="absolute inset-2 bg-gradient-to-b from-sky-100 to-pink-200 rounded-full border border-white flex flex-col justify-center items-center shadow-inner relative">
                        {/* Star Wizard Hat/Crown Leaf */}
                        <div className="absolute -top-3 w-6 h-6 bg-emerald-400 rounded-tr-[50%] rounded-bl-[50%] border-t border-r border-white rotate-45 flex items-center justify-center shadow-sm">
                          <span className="text-[7px] text-white -rotate-45 font-black">★</span>
                        </div>
                        
                        {/* Animated Big Shiny Cartoon Eyes */}
                        <div className="flex gap-2.5 mt-2.5">
                          {/* Eye Left */}
                          <div className="w-3.5 h-3.5 bg-neutral-800 rounded-full relative flex items-center justify-center animate-[pulse_1.5s_infinite]">
                            <div className="w-1.5 h-1.5 bg-white rounded-full absolute top-0.5 left-0.5"></div>
                          </div>
                          {/* Eye Right */}
                          <div className="w-3.5 h-3.5 bg-neutral-800 rounded-full relative flex items-center justify-center animate-[pulse_1.5s_infinite]">
                            <div className="w-1.5 h-1.5 bg-white rounded-full absolute top-0.5 left-0.5"></div>
                          </div>
                        </div>

                        {/* Blushing cheeks (Sweet bright pink circles) */}
                        <div className="flex gap-7 absolute top-7 w-full justify-center px-1">
                          <div className="w-2.5 h-1.5 bg-pink-400/70 rounded-full"></div>
                          <div className="w-2.5 h-1.5 bg-pink-400/70 rounded-full"></div>
                        </div>

                        {/* Little smiling mouth */}
                        <div className="w-3.5 h-2 border-b-2 border-neutral-700 rounded-b-full mt-1"></div>
                      </div>

                      {/* Tiny green leaves on sides */}
                      <div className="absolute -left-1.5 top-8 w-4 h-3 bg-emerald-300 rounded-tl-[80%] rounded-br-[80%] border-t border-l border-white rotate-12"></div>
                      <div className="absolute -right-1.5 top-8 w-4 h-3 bg-emerald-300 rounded-tr-[80%] rounded-bl-[80%] border-t border-r border-white -rotate-12"></div>
                    </div>

                    {/* Disney Magic Speech Bubble Dialog */}
                    <div className="flex-1 space-y-1 text-center sm:text-left relative">
                      <h5 className="text-xs font-black text-pink-700/90 tracking-widest uppercase flex items-center justify-center sm:justify-start gap-1">
                        <span>🌟</span> {t.welcomeCharacterTitle}
                      </h5>
                      <span className="absolute -left-3 top-5 w-3 h-3 bg-white border-l border-t border-pink-100 rotate-45 hidden sm:block"></span>
                      <p className="text-xs font-bold text-neutral-750 leading-relaxed bg-white px-4 py-2.5 rounded-2xl border border-pink-150/45 shadow-sm inline-block">
                        {t.welcomeCharacterBubble}
                      </p>
                    </div>

                  </div>


                  {/* MODULE 1: BLOSSOM PULSE NODE */}
                  {activeModule === 'blossom-pulse' && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      {/* Left: Input */}
                      <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-pink-200 shadow-xl h-fit">
                        <h4 className="text-lg font-serif font-bold text-neutral-900 flex items-center gap-2">
                          <span>🌸</span> Blossom Registry
                        </h4>
                        <p className="text-xs text-neutral-500 mt-1 mb-6 font-medium">Add new exotic flowers to recalibrate the bio-signals matrix.</p>

                        <form onSubmit={handleAddNewBloom} className="space-y-4">
                          <div>
                            <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Flower Name</label>
                            <input 
                              type="text"
                              value={newBloomName}
                              onChange={(e) => setNewBloomName(e.target.value)}
                              placeholder="e.g. Lavender Rose Glow"
                              className="w-full px-4 py-3 rounded-2xl border border-sky-200 focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs bg-white"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Flora Grouping</label>
                            <select
                              value={newBloomType}
                              onChange={(e) => setNewBloomType(e.target.value)}
                              className="w-full px-4 py-3 rounded-2xl border border-sky-200 text-xs bg-white"
                            >
                              <option value="Cerulean Sky Orchid">Cerulean Sky Orchid</option>
                              <option value="Cotton-Candy Peony">Cotton-Candy Peony</option>
                              <option value="Royal Indigo Lily">Royal Indigo Lily</option>
                            </select>
                          </div>

                          <button 
                            type="submit"
                            className="w-full bg-gradient-to-r from-sky-500 to-pink-500 text-white font-bold py-3.5 rounded-2xl text-xs tracking-wider uppercase transition-all shadow-md hover:shadow-lg cursor-pointer"
                          >
                            Register & Connect Node
                          </button>
                        </form>
                      </div>

                      {/* Right list */}
                      <div className="lg:col-span-2 bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-sky-100 shadow-xl">
                        <h4 className="text-lg font-serif font-bold text-neutral-900 mb-2">Live Orchid Sensors</h4>
                        <p className="text-xs text-neutral-500 mb-6 font-medium">Individual node readings on active flower health, soil pH levels and calyx cell ambient temperatures.</p>

                        {calibratedBlooms.length === 0 ? (
                          <div className="p-8 text-center border-2 border-dashed border-sky-200 rounded-3xl">
                            <p className="text-sm font-bold text-sky-850">All nodes disconnected</p>
                            <p className="text-xs text-neutral-400 mt-1">Add a registered flower to boot telemetry readings.</p>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            {calibratedBlooms.map((b) => (
                              <div key={b.id} className="p-5 bg-gradient-to-r from-sky-50/20 to-pink-50/20 rounded-2xl border border-sky-100/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                <div>
                                  <span className="text-[10px] font-mono font-bold text-indigo-500">{b.id.toUpperCase()}</span>
                                  <h5 className="font-bold text-neutral-800 text-base flex items-center gap-1.5">
                                    <span className={`${b.color}`}>●</span> {b.name}
                                  </h5>
                                  <div className="flex gap-4 mt-1">
                                    <span className="text-xs font-semibold text-neutral-500">Soil: <span className="text-neutral-700">{b.ph} pH</span></span>
                                    <span className="text-xs font-semibold text-neutral-500">Temp: <span className="text-neutral-700">{b.temp}°C</span></span>
                                  </div>
                                </div>

                                <div className="flex-1 max-w-xs w-full">
                                  <div className="flex justify-between text-xs font-bold text-indigo-900 mb-1">
                                    <span>Turgor Health Index</span>
                                    <span>{b.health}%</span>
                                  </div>
                                  <div className="w-full bg-sky-100 rounded-full h-2 overflow-hidden">
                                    <div className="bg-gradient-to-r from-sky-400 to-pink-400 h-full rounded-full" style={{ width: `${b.health}%` }}></div>
                                  </div>
                                </div>

                                <button
                                  onClick={() => handleRemoveBloom(b.id)}
                                  className="p-2.5 bg-white border border-pink-105 hover:bg-pink-50 rounded-xl text-rose-500 hover:text-rose-700 transition-colors shadow-sm cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}


                  {/* MODULE 2: 3D PETAL FLUID SIMULATION */}
                  {activeModule === 'petal-sim' && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      {/* Controls sidebar */}
                      <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-sky-200 shadow-xl space-y-5 h-fit">
                        <div>
                          <h4 className="text-lg font-serif font-bold text-indigo-950 flex items-center gap-1.5">
                            <span>💧</span> 3D Fluid Turgor
                          </h4>
                          <p className="text-xs text-neutral-500">Use parameters to morph real-time blossom fluid layers.</p>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <div className="flex justify-between text-xs font-bold text-sky-850 mb-1">
                              <span>Petal Solar Warmth</span>
                              <span className="text-pink-600">{petalWarmth}°C</span>
                            </div>
                            <input 
                              type="range"
                              min="20"
                              max="100"
                              value={petalWarmth}
                              onChange={(e) => setPetalWarmth(Number(e.target.value))}
                              className="w-full accent-pink-500 bg-sky-50"
                            />
                          </div>

                          <div>
                            <div className="flex justify-between text-xs font-bold text-sky-850 mb-1">
                              <span>Sap Water Viscosity</span>
                              <span className="text-indigo-600">{waterViscosity} mPa·s</span>
                            </div>
                            <input 
                              type="range"
                              min="10"
                              max="90"
                              value={waterViscosity}
                              onChange={(e) => setWaterViscosity(Number(e.target.value))}
                              className="w-full accent-sky-500"
                            />
                          </div>

                          <div>
                            <div className="flex justify-between text-xs font-bold text-sky-850 mb-1">
                              <span>Oscillating Frequency</span>
                              <span className="text-pink-600">{oscillatingFrequency} Hz</span>
                            </div>
                            <input 
                              type="range"
                              min="5"
                              max="80"
                              value={oscillatingFrequency}
                              onChange={(e) => setOscillatingFrequency(Number(e.target.value))}
                              className="w-full accent-pink-500"
                            />
                          </div>
                        </div>

                        <div className="bg-sky-50 p-4 rounded-xl border border-sky-100 text-[11px] text-sky-800 leading-relaxed font-semibold">
                          🌸 Fluidic feedback represents the internal vascular pressure (turgor) inside standard Peony flowers. The morphing geometry is fully handled via HTML Canvas calculations.
                        </div>
                      </div>

                      {/* Rendering stage */}
                      <div className="lg:col-span-2 bg-white/85 backdrop-blur-md p-6 rounded-3xl border border-sky-200/60 shadow-xl flex flex-col justify-between">
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-xs font-black text-indigo-950 uppercase tracking-widest bg-sky-100/60 px-3 py-1.5 rounded-full">
                            Active Petal Fluid Canvas Sim
                          </span>
                        </div>

                        <div className="h-[320px] bg-slate-50/50 rounded-2xl border border-sky-100 overflow-hidden relative flex items-center justify-center">
                          <canvas 
                            ref={petalFluidCanvasRef}
                            width={500}
                            height={300}
                            className="w-full h-full block"
                          />
                        </div>
                      </div>
                    </div>
                  )}


                  {/* MODULE 3: ACTIVE GREENHOUSE GRID */}
                  {activeModule === 'nursery-layout' && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      {/* Left selector */}
                      <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-sky-200 h-fit space-y-6">
                        <div>
                          <h4 className="text-lg font-serif font-bold text-indigo-950 flex items-center gap-1.5">
                            <span>🗺️</span> Layout Designer
                          </h4>
                          <p className="text-xs text-neutral-500">Pick node type and place onto the physical greenhouse grid below.</p>
                        </div>

                        <div className="flex flex-col gap-2">
                          <button
                            onClick={() => setActiveTileType('sensor')}
                            className={`w-full py-3 rounded-xl text-xs font-bold uppercase transition-all border text-left px-4 cursor-pointer flex justify-between items-center ${
                              activeTileType === 'sensor' 
                                ? 'bg-sky-500 border-sky-400 text-white' 
                                : 'bg-white border-neutral-200 text-neutral-700'
                            }`}
                          >
                            <span>🌸 Botanical Sensor</span>
                            <span className="text-[10px] font-mono">ACTIVE</span>
                          </button>

                          <button
                            onClick={() => setActiveTileType('sprinkler')}
                            className={`w-full py-3 rounded-xl text-xs font-bold uppercase transition-all border text-left px-4 cursor-pointer flex justify-between items-center ${
                              activeTileType === 'sprinkler' 
                                ? 'bg-pink-500 border-pink-400 text-white' 
                                : 'bg-white border-neutral-200 text-neutral-700'
                            }`}
                          >
                            <span>🌧️ Spray Sprinkler</span>
                            <span className="text-[10px] font-mono">ACTIVE</span>
                          </button>

                          <button
                            onClick={() => setActiveTileType('heater')}
                            className={`w-full py-3 rounded-xl text-xs font-bold uppercase transition-all border text-left px-4 cursor-pointer flex justify-between items-center ${
                              activeTileType === 'heater' 
                                ? 'bg-indigo-600 border-indigo-400 text-white' 
                                : 'bg-white border-neutral-200 text-neutral-700'
                            }`}
                          >
                            <span>🔥 Soil Sub-Heater</span>
                            <span className="text-[10px] font-mono">ACTIVE</span>
                          </button>
                        </div>

                        <div className="bg-pink-50/50 p-4 rounded-xl border border-pink-100 text-[10px] font-medium text-pink-950 leading-relaxed">
                          📌 Click any empty row/col cell on the right to position your custom element. Click again to dismantle the device.
                        </div>
                      </div>

                      {/* Right Grid map */}
                      <div className="lg:col-span-2 bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-sky-150 shadow-xl">
                        <h4 className="text-base font-bold text-neutral-800 mb-4 uppercase tracking-wider">Physical Hothouse Zone Matrix (7x7)</h4>
                        
                        <div className="grid grid-cols-7 gap-1.5 max-w-sm mx-auto">
                          {Array.from({ length: 7 }).map((_, r) =>
                            Array.from({ length: 7 }).map((_, c) => {
                              const match = nurseryGrid.find(node => node.row === r && node.col === c);
                              let cellColor = 'bg-white hover:bg-sky-50 border border-indigo-100';
                              let symbol = '';

                              if (match) {
                                if (match.type === 'sensor') {
                                  cellColor = 'bg-sky-500 text-white border-sky-650 animate-pulse';
                                  symbol = '🌸';
                                } else if (match.type === 'sprinkler') {
                                  cellColor = 'bg-pink-500 text-white border-pink-650';
                                  symbol = '🌧️';
                                } else if (match.type === 'heater') {
                                  cellColor = 'bg-indigo-600 text-white border-indigo-750';
                                  symbol = '🔥';
                                }
                              }

                              return (
                                <button
                                  key={`${r}-${c}`}
                                  onClick={() => handleGridClick(r, c)}
                                  className={`w-full aspect-square rounded-lg flex items-center justify-center text-xs transition-all shadow-sm font-semibold cursor-pointer ${cellColor}`}
                                >
                                  {symbol || ''}
                                </button>
                              );
                            })
                          )}
                        </div>

                        {/* Grid legend */}
                        <div className="mt-6 flex flex-wrap gap-4 justify-center text-xs font-semibold text-neutral-500 pt-4 border-t border-indigo-50/50">
                          <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-sky-500 rounded-sm"></span> Sensors ({nurseryGrid.filter(t => t.type === 'sensor').length})</span>
                          <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-pink-500 rounded-sm"></span> Sprinklers ({nurseryGrid.filter(t => t.type === 'sprinkler').length})</span>
                          <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-indigo-600 rounded-sm"></span> Heaters ({nurseryGrid.filter(t => t.type === 'heater').length})</span>
                        </div>
                      </div>
                    </div>
                  )}


                  {/* MODULE 4: GROWTH CHRONOLOGY */}
                  {activeModule === 'growth-chronology' && (
                    <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-sky-150 shadow-xl space-y-6">
                      <div>
                        <h4 className="text-lg font-serif font-bold text-indigo-950 flex items-center gap-1.5">
                          <span>📈</span> Chronology Stages
                        </h4>
                        <p className="text-xs text-neutral-500">Pick flower age categories below to examine photosynthesized curves and leaf expansions.</p>
                      </div>

                      {/* Stage togglers */}
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                        {(['seed', 'sprout', 'foliage', 'budding', 'blossoming'] as const).map((stage) => (
                          <button
                            key={stage}
                            onClick={() => {
                              setChronologicalStage(stage);
                              playSynthesizerNote(440);
                            }}
                            className={`py-3.5 rounded-2xl text-xs font-bold uppercase transition-all border cursor-pointer ${
                              chronologicalStage === stage 
                                ? 'bg-pink-500 border-pink-400 text-white shadow-md' 
                                : 'bg-white border-sky-100 text-indigo-900 hover:bg-sky-50'
                            }`}
                          >
                            {stage}
                          </button>
                        ))}
                      </div>

                      {/* Stage information stats */}
                      <div className="p-6 bg-gradient-to-tr from-sky-50/40 via-white to-pink-50/40 rounded-3xl border border-sky-100 grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                          <span className="text-[10px] font-black text-neutral-405 uppercase">Estimated Duration</span>
                          <p className="text-xl font-serif font-bold text-neutral-800 mt-1">
                            {chronologicalStage === 'seed' && '5 - 8 Days'}
                            {chronologicalStage === 'sprout' && '12 - 18 Days'}
                            {chronologicalStage === 'foliage' && '25 - 30 Days'}
                            {chronologicalStage === 'budding' && '40 - 45 Days'}
                            {chronologicalStage === 'blossoming' && '60 - 90 Days'}
                          </p>
                        </div>

                        <div>
                          <span className="text-[10px] font-black text-neutral-405 uppercase">Chlorophyll Density</span>
                          <p className="text-xl font-serif font-bold text-neutral-800 mt-1">
                            {chronologicalStage === 'seed' && '0.2 mg/L'}
                            {chronologicalStage === 'sprout' && '1.4 mg/L'}
                            {chronologicalStage === 'foliage' && '4.8 mg/L'}
                            {chronologicalStage === 'budding' && '7.2 mg/L'}
                            {chronologicalStage === 'blossoming' && '9.5 mg/L (Max)'}
                          </p>
                        </div>

                        <div>
                          <span className="text-[10px] font-black text-neutral-415 uppercase">Primary Light Spectrum</span>
                          <p className="text-xl font-serif font-bold text-indigo-600 mt-1 uppercase">
                            {chronologicalStage === 'seed' && 'No spectrum / dark'}
                            {chronologicalStage === 'sprout' && 'Deep Blue Light'}
                            {chronologicalStage === 'foliage' && 'Royal Indigo Blend'}
                            {chronologicalStage === 'budding' && 'Bright Coral Red'}
                            {chronologicalStage === 'blossoming' && 'Full Daylight Sun'}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}


                  {/* MODULE 5: BOTANICAL SAGE GUIDANCE */}
                  {activeModule === 'diagnostic-dome' && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
                      {/* Left sidebar input form proxying server-side diagnostics endpoint */}
                      <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-sky-150 h-fit space-y-4">
                        <h4 className="text-lg font-serif font-bold text-indigo-950 flex items-center gap-1.5">
                          <span>✨</span> Botanical Sage Counselor
                        </h4>
                        <p className="text-xs text-neutral-500">Provide physical plant parameters for severe diagnostics mapping.</p>

                        <div className="space-y-4 pt-2">
                          <div>
                            <label className="block text-[10px] font-black text-indigo-900 uppercase tracking-widest mb-1.5">Subject Species name</label>
                            <input 
                              type="text"
                              value={customSubject}
                              onChange={(e) => setCustomSubject(e.target.value)}
                              placeholder="e.g. Sapphire Bloom Violet"
                              className="w-full px-4 py-3 rounded-2xl border border-indigo-200 text-xs bg-white"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-black text-indigo-900 uppercase tracking-widest mb-1.5">Observed Symptom Pattern</label>
                            <select
                              value={symptomSelection}
                              onChange={(e) => setSymptomSelection(e.target.value)}
                              className="w-full px-4 py-3 rounded-2xl border border-indigo-200 text-xs bg-white"
                            >
                              <option value="Petal Tip Yellowing">Petal Tip Yellowing</option>
                              <option value="Calyx turgor pressure drop">Calyx turgor pressure drop</option>
                              <option value="Sweet scent lack of VOC volatiles">Sweet scent lack of VOC volatiles</option>
                              <option value="Hydration decay at roots">Hydration decay at roots</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-[10px] font-black text-indigo-900 uppercase tracking-widest mb-1.5">Anomalies or environmental inputs</label>
                            <textarea 
                              value={extraAnomalies}
                              onChange={(e) => setExtraAnomalies(e.target.value)}
                              placeholder="e.g. Light cycle is stuck at 8 hrs, humidity remains at 82%"
                              className="w-full h-20 px-4 py-3 rounded-2xl border border-indigo-200 text-xs bg-white focus:outline-none focus:border-indigo-500 text-neutral-800"
                            />
                          </div>

                          <button
                            onClick={handleGetAuraDiagnosis}
                            disabled={diagnosisPending}
                            className="w-full py-4 bg-gradient-to-r from-sky-400 to-indigo-600 hover:opacity-95 text-white font-bold rounded-2xl text-xs tracking-wider uppercase transition-all shadow-md active:scale-95 cursor-pointer"
                          >
                            {diagnosisPending ? 'Synthesizing cure rules...' : 'Submit Diagnostics Request'}
                          </button>
                        </div>
                      </div>

                      {/* Right feedback display */}
                      <div className="lg:col-span-2 bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-sky-150 shadow-xl flex flex-col justify-between">
                        <div>
                          <h4 className="text-base font-serif font-bold text-neutral-800 mb-2">Botanical Diagnostics Recommendation</h4>
                          <p className="text-xs text-neutral-500 mb-4">Gemini-engineered organic and molecular treatment suggestions are compiled here.</p>
                        </div>

                        <div className="flex-1 min-h-[220px] bg-gradient-to-r from-sky-50/20 to-pink-50/20 p-6 rounded-2xl border border-indigo-150 relative overflow-y-auto mb-4">
                          {diagnosticCure ? (
                            <p className="text-xs text-indigo-950 leading-relaxed font-semibold whitespace-pre-line">
                              {diagnosticCure}
                            </p>
                          ) : (
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                              <Sparkles className="w-10 h-10 text-indigo-300 animate-pulse mb-2" />
                              <p className="text-xs font-bold text-neutral-400 uppercase">Awaiting diagnostics calibration query details</p>
                              <p className="text-[10px] text-neutral-400/80 mt-1">Submit the parameters on the left to activate server-side analytics.</p>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-2 text-[10px] font-bold text-indigo-600 bg-sky-100/50 p-3 rounded-xl border border-sky-150">
                          <Info className="w-4 h-4" />
                          <span>Cures emphasize organic floral fertilizers, optimal soil flushes, and localized sound tuning.</span>
                        </div>
                      </div>
                    </div>
                  )}


                  {/* MODULE 6: SCENT VOC ANALYTICS */}
                  {activeModule === 'voc-sensor' && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      {/* Sidebar parameters */}
                      <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-teal-200 shadow-xl space-y-4 h-fit">
                        <div>
                          <h4 className="text-lg font-serif font-bold text-teal-950 flex items-center gap-1.5">
                            <span>🍃</span> VOC Scent Waves
                          </h4>
                          <p className="text-xs text-neutral-500 font-medium">Measure sweet volatile compounds emitting in real-time.</p>
                        </div>

                        <div className="space-y-4 pt-2">
                          <div>
                            <div className="flex justify-between text-xs font-bold text-teal-900 mb-1">
                              <span>Rose Ketone Index</span>
                              <span>{roseKetoneValue}%</span>
                            </div>
                            <input 
                              type="range"
                              min="10"
                              max="100"
                              value={roseKetoneValue}
                              onChange={(e) => setRoseKetoneValue(Number(e.target.value))}
                              className="w-full accent-pink-500 bg-teal-50"
                            />
                          </div>

                          <div>
                            <div className="flex justify-between text-xs font-bold text-teal-900 mb-1">
                              <span>Linalool Molecules</span>
                              <span>{linaloolValue}%</span>
                            </div>
                            <input 
                              type="range"
                              min="10"
                              max="100"
                              value={linaloolValue}
                              onChange={(e) => setLinaloolValue(Number(e.target.value))}
                              className="w-full accent-sky-500"
                            />
                          </div>

                          <div>
                            <div className="flex justify-between text-xs font-bold text-teal-900 mb-1">
                              <span>Pollen Release Rate</span>
                              <span>{pollenReleaseRate} grains/s</span>
                            </div>
                            <input 
                              type="range"
                              min="0"
                              max="90"
                              value={pollenReleaseRate}
                              onChange={(e) => setPollenReleaseRate(Number(e.target.value))}
                              className="w-full accent-yellow-400 cursor-pointer"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Display waves */}
                      <div className="lg:col-span-2 bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-teal-150 shadow-xl flex flex-col justify-between animate-fade-in">
                        <span className="text-xs font-black text-teal-950 uppercase tracking-widest bg-teal-50 px-3 py-1.5 rounded-full border border-teal-200">
                          Active VOC Scent Spectrograph waves
                        </span>

                        <div className="h-[280px] bg-slate-50/50 rounded-2xl border border-teal-100 overflow-hidden relative flex items-center justify-center mt-3">
                          <canvas 
                            ref={scentWaveCanvasRef}
                            width={500}
                            height={250}
                            className="w-full h-full block"
                          />
                        </div>
                      </div>
                    </div>
                  )}


                  {/* MODULE 9: CLIMATE DECK SANCTUARY */}
                  {activeModule === 'environment-matrix' && (
                    <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-sky-150 shadow-xl space-y-6">
                      <div>
                        <h4 className="text-lg font-serif font-bold text-indigo-950 flex items-center gap-1.5">
                          <span>🛡️</span> Multi-Dome Climate Rooms
                        </h4>
                        <p className="text-xs text-neutral-500 font-medium">Pick dome cells to calibrate background target humidity and temperature vectors instantly.</p>
                      </div>

                      {/* Dome selectors */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in">
                        {climateDomes.map((dome, idx) => (
                          <button
                            key={dome.name}
                            onClick={() => {
                              setSelectedDomeIndex(idx);
                              playSynthesizerNote(330); 
                            }}
                            className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                              selectedDomeIndex === idx
                                ? 'bg-indigo-500 border-indigo-400 text-white shadow-md'
                                : 'bg-white border-sky-100 hover:bg-sky-50 text-indigo-900'
                            }`}
                          >
                            <span className="text-[9px] font-mono font-black uppercase text-pink-500">DOME BLOCK #0{idx+1}</span>
                            <h5 className="font-bold text-base mt-1">{dome.name}</h5>
                            <div className="mt-4 flex gap-4 text-xs font-semibold opacity-90">
                              <span>Temp: {dome.temp}</span>
                              <span>Moisture: {dome.moisture}</span>
                            </div>
                          </button>
                        ))}
                      </div>

                      {/* Display detail */}
                      <div className="p-6 bg-gradient-to-r from-sky-50/20 to-pink-50/20 rounded-3xl border border-sky-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                          <span className="text-[10px] font-black text-indigo-950 uppercase tracking-widest block font-bold">Active Dome Bio-Signal Status</span>
                          <h6 className="font-serif font-black text-xl text-neutral-800 mt-1">{climateDomes[selectedDomeIndex].name}</h6>
                        </div>

                        <div className="px-4 py-2 bg-white rounded-xl border border-sky-100 text-xs font-bold text-pink-750 animate-pulse">
                          ✨ STATE: {climateDomes[selectedDomeIndex].bioSignal}
                        </div>
                      </div>
                    </div>
                  )}


                  {/* MODULE 10: BIO-ACOUSTIC RESONANCE */}
                  {activeModule === 'acoustic-vibrations' && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      {/* Sliders panel */}
                      <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-pink-200 shadow-xl space-y-4 h-fit animate-fade-in">
                        <div>
                          <h4 className="text-lg font-serif font-bold text-pink-950 flex items-center gap-1.5">
                            <span>🎵</span> Bio-Acoustic Sap Resonance
                          </h4>
                          <p className="text-xs text-neutral-500 font-medium font-medium">Synthesize micro-frequencies representing live water flows in plant stems.</p>
                        </div>

                        <div className="space-y-4 pt-2">
                          <div>
                            <div className="flex justify-between text-xs font-bold text-pink-900 mb-1">
                              <span>Manual Frequency</span>
                              <span>{manualResonanceHz} Hz</span>
                            </div>
                            <input 
                              type="range"
                              min="150"
                              max="650"
                              value={manualResonanceHz}
                              onChange={(e) => setManualResonanceHz(Number(e.target.value))}
                              className="w-full accent-pink-500 animate-pulse cursor-pointer"
                            />
                          </div>

                          <div>
                            <div className="flex justify-between text-xs font-bold text-pink-900 mb-1">
                              <span>Composite Harmonics</span>
                              <span>{acousticHarmonics} Nodes</span>
                            </div>
                            <input 
                              type="range"
                              min="1"
                              max="6"
                              value={acousticHarmonics}
                              onChange={(e) => setAcousticHarmonics(Number(e.target.value))}
                              className="w-full accent-indigo-500"
                            />
                          </div>
                        </div>

                        <div className="bg-pink-50 p-4 rounded-xl border border-pink-100 text-[11px] text-pink-900 font-medium leading-relaxed">
                          🎵 Standard sound osc calculations show that sap cells respond gently when bathed in sweet frequencies from <code className="font-bold">432 Hz</code> to <code className="font-bold">528 Hz</code>.
                        </div>
                      </div>

                      {/* Display visualizer waves */}
                      <div className="lg:col-span-2 bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-pink-150 shadow-xl flex flex-col justify-between">
                        <span className="text-xs font-black text-pink-950 uppercase tracking-widest bg-pink-50 px-3 py-1.5 rounded-full border border-pink-200">
                          Sap Acoustic Waves Oscilloscope
                        </span>

                        <div className="h-[280px] bg-slate-50/50 rounded-2xl border border-pink-100 overflow-hidden relative flex items-center justify-center mt-3">
                          <canvas 
                            ref={acousticVibeCanvasRef}
                            width={500}
                            height={250}
                            className="w-full h-full block"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              )}

            </div>
          </div>


          {/* VIEW C: RIGHT SIDE FLOATING BOTANICAL SANCTUARY CHAT SIDEBAR ("PhytoLily") */}
          {isChatOpen && (
            <aside 
              id="botanical-chat-sidebar" 
              className="w-80 md:w-96 border-l border-pink-100 bg-white/90 backdrop-blur-xl relative z-20 flex flex-col justify-between shadow-2xl transition-all h-screen animate-slide-in"
            >
              {/* Header */}
              <div className="p-5 border-b border-pink-100 flex items-center justify-between bg-gradient-to-r from-sky-50 to-pink-50">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-pink-500 rounded-xl text-white shadow-sm">
                    🌸
                  </span>
                  <div>
                    <h4 className="font-serif font-black text-sm text-neutral-800">
                      Companion: PhytoLily
                    </h4>
                    <span className="text-[9px] font-bold text-pink-600 block leading-none uppercase">
                      Enchanted Lily Botanist
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setIsChatOpen(false)}
                  className="font-bold text-xs text-neutral-500 hover:text-neutral-800 bg-white/85 px-2.5 py-1.5 rounded-full border border-neutral-100 cursor-pointer"
                >
                  Hide ×
                </button>
              </div>

              {/* Chat history logs */}
              <div className="flex-1 p-5 overflow-y-auto space-y-4 text-xs font-medium">
                {chatMessages.map((msg, idx) => (
                  <div 
                    key={idx} 
                    className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <span className="text-[9px] text-neutral-400 font-bold uppercase tracking-wider mb-1 px-1">
                      {msg.sender === 'user' ? 'Analyst User' : 'PhytoLily'} • {msg.timestamp}
                    </span>
                    
                    <div 
                      className={`p-3.5 rounded-2xl max-w-[85%] leading-relaxed border select-text ${
                        msg.sender === 'user'
                          ? 'bg-gradient-to-tr from-sky-450 to-sky-500 text-sky-950 border-sky-300/40 rounded-tr-none font-semibold'
                          : 'bg-gradient-to-tr from-pink-50/70 to-indigo-50/40 text-neutral-800 border-pink-150/50 rounded-tl-none font-medium'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {chatLoading && (
                  <div className="flex items-center gap-2 text-neutral-450 font-bold uppercase tracking-widest text-[10px] p-2 animate-bounce">
                    <span>🌸</span> PhytoLily is digesting botanical metrics...
                  </div>
                )}
              </div>

              {/* Quick suggestions questions */}
              <div className="px-5 py-3 border-t border-dashed border-indigo-100/50 flex flex-wrap gap-2 text-[10px] font-bold">
                <button
                  onClick={() => {
                    setChatInput('Recommend diagnostic cure for cotton-candy peony');
                  }}
                  className="px-2.5 py-1.5 bg-neutral-100 hover:bg-sky-50 text-neutral-600 hover:text-sky-800 rounded-full border border-neutral-200/50 cursor-pointer transition-colors"
                >
                  🌸 Peony Curatives
                </button>
                <button
                  onClick={() => {
                    setChatInput('How to optimize turgor pressure?');
                  }}
                  className="px-2.5 py-1.5 bg-neutral-100 hover:bg-pink-50 text-neutral-600 hover:text-pink-800 rounded-full border border-neutral-200/50 cursor-pointer transition-colors"
                >
                  💧 Cell Turgor Info
                </button>
              </div>

              {/* Input sender form */}
              <form onSubmit={handleSendMessage} className="p-4 border-t border-pink-100 bg-white/95 flex gap-2">
                <input 
                  type="text"
                  placeholder="Ask PhytoLily about plants..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-2xl border border-pink-200 focus:outline-none focus:border-pink-500 text-xs text-neutral-800 font-semibold"
                />
                <button
                  type="submit"
                  disabled={chatLoading}
                  className="p-3 bg-gradient-to-r from-pink-500 to-indigo-500 rounded-2xl text-white shadow-md active:scale-95 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </aside>
          )}

        </div>
      )}

    </div>
  );
}
