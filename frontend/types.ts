export type ScopeTopic =
  | 'Governance'
  | 'Regulations & Compliance'
  | 'Risk Management'
  | 'Technology'
  | 'Information & Cyber Security'
  | 'Not in scope'
  | 'General';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  topic?: ScopeTopic;
  timestamp: string;
  isStreaming?: boolean;
  groundingSources?: {
    title: string;
    uri?: string;
  }[];
}

export interface TopicInfo {
  id: ScopeTopic;
  title: string;
  description: string;
  prefixDoc: string;
  iconName: string;
}
