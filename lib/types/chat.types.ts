export interface User {
  id: string;
  name: string;
  avatar: string;
  isOnline?: boolean;
}

export interface Message {
  id: string;
  text: string;
  timestamp: string;
  isSentByUser: boolean;
}

export interface Conversation {
  id: string;
  user: User;
  lastMessage: string;
  lastMessageTimestamp: string;
  isActive?: boolean;
  messages: Message[];
}