
export interface MenuItem {
  name: string;
  description: string;
}

export interface MenuSection {
  title: string;
  items: MenuItem[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
