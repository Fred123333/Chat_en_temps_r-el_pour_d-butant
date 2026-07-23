
'use client';

import { useState } from 'react';
import { Plus, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '@/lib/context/ThemeContext';
import { SearchBar } from '@/components/ui/SearchBar';
import { ConversationItem } from '@/components/ui/ConversationItem';
import { Conversation } from '@/lib/types/chat.types';
import { cn } from '@/lib/utils';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  onNewChat: () => void;
  onSelectConversation: (conversationId: string) => void;
  onDeleteConversation: (conversationId: string) => void;
  conversations: Conversation[];
  activeConversationId: string | null;
}

export const Sidebar = ({
  isOpen,
  onToggle,
  onNewChat,
  onSelectConversation,
  onDeleteConversation,
  conversations,
  activeConversationId,
}: SidebarProps) => {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredConversations = conversations.filter((conv) =>
    conv.user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={onToggle}
        />
      )}

      <div
        className={cn(
          'w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col transition-transform duration-300 ease-in-out z-40 fixed md:relative h-full',
          isOpen ? 'translate-x-0' : '-translate-x-full',
          'md:translate-x-0'
        )}
      >
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-800 dark:text-white">
            Messages
          </h1>
          <div className="flex items-center space-x-1">
            <button
              onClick={onNewChat}
              className="text-blue-500 dark:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded-full transition-colors"
              aria-label="Nouvelle conversation"
            >
              <Plus className="h-5 w-5" />
            </button>
            <button
              onClick={toggleDarkMode}
              className="text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded-full transition-colors"
              aria-label="Basculer le mode sombre"
            >
              {isDarkMode ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>
            <button
              onClick={onToggle}
              className="md:hidden text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded-full transition-colors"
              aria-label="Fermer la sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="p-3 border-b border-gray-200 dark:border-gray-700">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredConversations.map((conversation) => (
            <ConversationItem
              key={conversation.id}
              conversation={conversation}
              onSelect={onSelectConversation}
              onDelete={onDeleteConversation}
              isActive={conversation.id === activeConversationId}
            />
          ))}
          {filteredConversations.length === 0 && (
            <div className="p-4 text-center text-gray-500 dark:text-gray-400 text-sm">
              Aucune conversation trouvée
            </div>
          )}
        </div>
      </div>
    </>
  );
};
