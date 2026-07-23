
'use client';

import { Trash2 } from 'lucide-react';
import { Conversation } from '@/lib/types/chat.types';
import { cn } from '@/lib/utils';

interface ConversationItemProps {
  conversation: Conversation;
  onSelect: (conversationId: string) => void;
  onDelete: (conversationId: string) => void;
  isActive: boolean;
}

export const ConversationItem = ({
  conversation,
  onSelect,
  onDelete,
  isActive,
}: ConversationItemProps) => {
  const { user, lastMessage, lastMessageTimestamp } = conversation;

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation(); // Empêcher la sélection de la conversation
    if (confirm('Supprimer cette conversation ?')) {
      onDelete(conversation.id);
    }
  };

  return (
    <div
      className={cn(
        'group p-3 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors relative',
        isActive && 'bg-blue-50 dark:bg-gray-700'
      )}
      onClick={() => onSelect(conversation.id)}
    >
      <div className="flex items-center space-x-3">
        <div className="relative">
          <img
            src={user.avatar}
            alt={`Avatar de ${user.name}`}
            className="w-10 h-10 rounded-full"
          />
          {user.isOnline && (
            <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-500 ring-2 ring-white dark:ring-gray-800" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
            {user.name}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
            {lastMessage}
          </p>
        </div>
        <span className="text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap">
          {lastMessageTimestamp}
        </span>
        {/* Bouton supprimer visible au survol */}
        <button
          onClick={handleDelete}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-full hover:bg-red-100 dark:hover:bg-red-900 text-gray-400 hover:text-red-600 dark:hover:text-red-400"
          aria-label="Supprimer la conversation"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
