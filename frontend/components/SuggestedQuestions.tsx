import React, { useState } from 'react';
import { Globe2, ArrowRight } from 'lucide-react';

interface SuggestedQuestionsProps {
  onSelectPrompt: (prompt: string) => void;
}

interface LanguageSection {
  code: string;
  label: string;
  prompts: {
    text: string;
    topic: string;
  }[];
}

const LANGUAGES: LanguageSection[] = [
  {
    code: 'en',
    label: 'English',
    prompts: [
      {
        text: 'What is Sahakar Sarathi (SSPL) and who owns it?',
        topic: 'Governance',
      },
      {
        text: 'How many Rural Cooperative Banks does SSPL currently service?',
        topic: 'Governance',
      },
      {
        text: 'What is the full form of FREE in RBI FREE-AI framework?',
        topic: 'Regulations',
      },
      {
        text: 'What are the 6 pillars of RBI FREE-AI framework?',
        topic: 'Regulations',
      },
    ],
  },
  {
    code: 'hi',
    label: 'हिन्दी (Hindi)',
    prompts: [
      {
        text: 'सहकार सारथी (SSPL) क्या है और इसके प्रमोटर कौन हैं?',
        topic: 'शासन (Governance)',
      },
      {
        text: 'RBI के FREE-AI फ्रेमवर्क के 6 पिलर्स कौन से हैं?',
        topic: 'विनियम (Regulations)',
      },
      {
        text: 'मॉडल रिस्क मैनेजमेंट (MRM) गाइडलाइंस कब जारी की गई थीं?',
        topic: 'जोखिम प्रबंधन (Risk)',
      },
      {
        text: 'सहकारी बैंकों के लिए साइबर सुरक्षा के क्या मुख्य नियम हैं?',
        topic: 'साइबर सुरक्षा (Security)',
      },
    ],
  },
  {
    code: 'mr',
    label: 'मराठी (Marathi)',
    prompts: [
      {
        text: 'सायबर सुरक्षेसाठी बँकेने काय करावे?',
        topic: 'माहिती सुरक्षा',
      },
      {
        text: 'सहकार सारथी भारतातील किती ग्रामीण सहकारी बँकांना सेवा देते?',
        topic: 'प्रशासन',
      },
    ],
  },
  {
    code: 'gu',
    label: 'ગુજરાતી (Gujarati)',
    prompts: [
      {
        text: 'RBI FREE-AI ફ્રેમવર્કમાં FREE નું પૂરું નામ શું છે?',
        topic: 'નિયમન (Regulations)',
      },
      {
        text: 'સહકાર સારથી ગ્રામીણ સહકારી બેંકો માટે શું કામ કરે છે?',
        topic: 'ગવર્નન્સ',
      },
    ],
  },
  {
    code: 'ta',
    label: 'தமிழ் (Tamil)',
    prompts: [
      {
        text: 'SSPL எத்தனை வங்கிகளுக்குச் சேவை வழங்குகிறது?',
        topic: 'நிர்வாகம் (Governance)',
      },
    ],
  },
];

export const SuggestedQuestions: React.FC<SuggestedQuestionsProps> = ({ onSelectPrompt }) => {
  const [selectedLang, setSelectedLang] = useState('en');

  const currentSection = LANGUAGES.find((l) => l.code === selectedLang) || LANGUAGES[0];

  return (
    <div className="w-full bg-white rounded-2xl border border-sage-200 p-4 sm:p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-sage-100">
        <div className="flex items-center gap-2">
          <Globe2 className="w-4 h-4 text-sage-600" />
          <h4 className="text-xs font-bold text-sage-900 uppercase tracking-wide">
            Frequently Asked by Bank Officers
          </h4>
        </div>

        {/* Language Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setSelectedLang(lang.code)}
              className={`text-xs px-2.5 py-1 rounded-lg font-medium transition-colors whitespace-nowrap ${
                selectedLang === lang.code
                  ? 'bg-sage-800 text-white font-semibold'
                  : 'bg-sage-50 hover:bg-sage-100 text-sage-700'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      {/* Prompts list */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
        {currentSection.prompts.map((item, idx) => (
          <button
            key={idx}
            onClick={() => onSelectPrompt(item.text)}
            className="group flex items-center justify-between p-3 rounded-xl bg-sage-50/60 hover:bg-sage-100/90 border border-sage-200/80 hover:border-sage-300 text-left transition-all duration-150"
          >
            <div className="pr-2">
              <span className="text-[10px] font-semibold text-sage-600 uppercase tracking-wider block mb-0.5">
                {item.topic}
              </span>
              <p className="text-xs font-medium text-sage-950 group-hover:text-sage-800 leading-snug">
                {item.text}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-sage-400 group-hover:text-sage-700 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
};
