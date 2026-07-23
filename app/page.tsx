
'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { ChatArea } from '@/components/layout/ChatArea';
import { NewChatModal } from '@/components/modal/NewChatModal';
import { Conversation } from '@/lib/types/chat.types';

// Données mockées
const initialConversations: Conversation[] = [
  {
    id: '1',
    user: {
      id: 'u1',
      name: 'Jean Dupont',
      avatar: 'https://picsum.photos/50?random=1',
      isOnline: true,
    },
    lastMessage: 'Salut, ça va ?',
    lastMessageTimestamp: '12:30',
    isActive: false,
    messages: [
      {
        id: 'm1',
        text: 'Bonjour, ça va bien, et toi ?',
        timestamp: '12:25',
        isSentByUser: false,
      },
      {
        id: 'm2',
        text: 'Super ! On se voit ce soir ?',
        timestamp: '12:28',
        isSentByUser: true,
      },
      {
        id: 'm3',
        text: 'Salut, ça va ?',
        timestamp: '12:30',
        isSentByUser: false,
      },
    ],
  },
  {
    id: '2',
    user: {
      id: 'u2',
      name: 'Marie Lambert',
      avatar: 'https://picsum.photos/50?random=2',
      isOnline: true,
    },
    lastMessage: "Je t'envoie le document",
    lastMessageTimestamp: '10:15',
    isActive: true,
    messages: [
      {
        id: 'm4',
        text: "Bonjour, as-tu eu le temps de regarder le document que je t'ai envoyé ?",
        timestamp: '10:15',
        isSentByUser: false,
      },
      {
        id: 'm5',
        text: "Oui, je l'ai reçu. Je te fais un retour cet après-midi.",
        timestamp: '10:18',
        isSentByUser: true,
      },
    ],
  },
];

export default function Home() {
  const [conversations, setConversations] = useState(initialConversations);
  const [activeConversationId, setActiveConversationId] = useState('2');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const activeConversation = conversations.find(
    (conv) => conv.id === activeConversationId
  ) || null;

  const handleSelectConversation = (id: string) => {
    setActiveConversationId(id);
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  };

  const handleDeleteConversation = (id: string) => {
    setConversations((prev) => prev.filter((conv) => conv.id !== id));
    // Si la conversation active est supprimée, sélectionner la première restante ou null
    if (activeConversationId === id) {
      const remaining = conversations.filter((conv) => conv.id !== id);
      if (remaining.length > 0) {
        setActiveConversationId(remaining[0].id);
      } else {
        setActiveConversationId('');
      }
    }
  };

  const handleSendMessage = (text: string) => {
    if (!activeConversation) return;

    const newMessage = {
      id: `m${Date.now()}`,
      text,
      timestamp: new Date().toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      isSentByUser: true,
    };

    setConversations((prev) =>
      prev.map((conv) => {
        if (conv.id === activeConversation.id) {
          return {
            ...conv,
            messages: [...conv.messages, newMessage],
            lastMessage: text,
            lastMessageTimestamp: newMessage.timestamp,
          };
        }
        return conv;
      })
    );
  };

  const handleCreateConversation = (contactName: string) => {
    const newConversation: Conversation = {
      id: `conv-${Date.now()}`,
      user: {
        id: `u-${Date.now()}`,
        name: contactName,
        avatar: `https://picsum.photos/50?random=${Date.now()}`,
        isOnline: true,
      },
      lastMessage: 'Nouvelle conversation',
      lastMessageTimestamp: new Date().toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      isActive: false,
      messages: [],
    };

    setConversations((prev) => [...prev, newConversation]);
    setActiveConversationId(newConversation.id);
  };

  return (
    <div className="flex h-screen w-full overflow-hidden">
      <Sidebar
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        onNewChat={() => setIsModalOpen(true)}
        onSelectConversation={handleSelectConversation}
        onDeleteConversation={handleDeleteConversation}
        conversations={conversations}
        activeConversationId={activeConversationId}
      />

      <div className="flex-1">
        <ChatArea
          conversation={activeConversation}
          onToggleSidebar={() => setIsSidebarOpen(true)}
          onSendMessage={handleSendMessage}
        />
      </div>

      <NewChatModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateConversation}
      />
    </div>
  );
}
