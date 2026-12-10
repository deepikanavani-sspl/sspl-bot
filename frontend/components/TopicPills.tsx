import React from 'react';
import { ScopeTopic } from '../types';
import { Building2, FileCheck2, AlertTriangle, Cpu, Lock } from 'lucide-react';

interface TopicPillsProps {
  onSelectTopic: (topic: string, promptExample: string) => void;
  activeTopic?: ScopeTopic;
}

const TOPICS = [
  {
    name: 'Governance',
    code: 'GOV_',
    icon: Building2,
    example: 'What is Sahakar Sarathi and who owns it?',
    desc: 'Structure, Promoters & RCB Shared Services',
  },
  {
    name: 'Regulations & Compliance',
    code: 'REG_',
    icon: FileCheck2,
    example: 'What are the RBI FREE-AI framework 6 pillars?',
    desc: 'RBI, NABARD & Ministry Directives',
  },
  {
    name: 'Risk Management',
    code: 'RISK_',
    icon: AlertTriangle,
    example: 'Tell me about the Model Risk Management guidelines for banks',
    desc: 'MRM, Operational & Credit Controls',
  },
  {
    name: 'Technology',
    code: 'TECH_',
    icon: Cpu,
    example: 'What digital infrastructure and CBS solutions does SSPL provide?',
    desc: 'Cloud, CBS & Digital Payments',
  },
  {
    name: 'Information & Cyber Security',
    code: 'SEC_',
    icon: Lock,
    example: 'What cybersecurity measures should cooperative banks follow against threats?',
    desc: 'SOC, VAPT, Audit Trails & Defense',
  },
];

export const TopicPills: React.FC<TopicPillsProps> = ({ onSelectTopic, activeTopic }) => {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs font-semibold text-sage-800 uppercase tracking-wider flex items-center gap-1.5">
          <span>5 Scope Knowledge Domains</span>
          <span className="text-[10px] text-sage-600 font-normal">· Click to explore verified documents</span>
        </h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
        {TOPICS.map((topic) => {
          const Icon = topic.icon;
          const isSelected = activeTopic === topic.name;

          return (
            <button
              key={topic.name}
              onClick={() => onSelectTopic(topic.name, topic.example)}
              className={`text-left p-2.5 rounded-xl border transition-all duration-200 flex flex-col justify-between ${
                isSelected
                  ? 'bg-sage-800 text-white border-sage-800 shadow-md ring-2 ring-sage-400'
                  : 'bg-white hover:bg-sage-50 text-sage-900 border-sage-200 hover:border-sage-300 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-1">
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                    isSelected ? 'bg-sage-700 text-white' : 'bg-sage-100 text-sage-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                    isSelected ? 'bg-sage-700 text-sage-200' : 'bg-sage-100 text-sage-600'
                  }`}
                >
                  {topic.code}
                </span>
              </div>

              <div className="mt-1">
                <div className="text-xs font-bold leading-tight">{topic.name}</div>
                <div
                  className={`text-[10px] mt-0.5 line-clamp-1 ${
                    isSelected ? 'text-sage-200' : 'text-sage-600'
                  }`}
                >
                  {topic.desc}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
