
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface TechItem {
  name: string;
  category: 'Backend' | 'Frontend' | 'DevOps' | 'AI';
  icon?: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}
