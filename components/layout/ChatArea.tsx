'use client';

import { Menu, MoreVertical, Send } from 'lucide-react';
import { MessageBubble } from '@/components/ui/MessageBubble';
import { Conversation } from '@/lib/types/chat.types';

interface ChatAreaProps {
  conversation: Conversation | null;
  onToggleSidebar: () => void;
  onSendMessage: (message: string) => void;
}

export const ChatArea = ({
  conversation,
  onToggleSidebar,
  onSendMessage,
}: ChatAreaProps) => {
  if (!conversation) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <p className="text-gray-500 dark:text-gray-400">
          Sélectionnez une conversation
        </p>
      </div>
    );
  }

  const messages = conversation.messages || [];

  return (
    <div className="flex-1 flex flex-col h-full bg-gray-50 dark:bg-gray-900">
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between bg-white dark:bg-gray-800">
        <div className="flex items-center">
          <button
            onClick={onToggleSidebar}
            className="md:hidden text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded-full mr-2 transition-colors"
            aria-label="Ouvrir la sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="relative">
            <img
              src={conversation.user.avatar}
              alt={`Avatar de ${conversation.user.name}`}
              className="w-10 h-10 rounded-full"
            />
            {conversation.user.isOnline && (
              <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-500 ring-2 ring-white dark:ring-gray-800" />
            )}
          </div>
          <div className="ml-3">
            <h2 className="font-semibold text-gray-900 dark:text-white">
              {conversation.user.name}
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {conversation.user.isOnline ? 'En ligne' : 'Hors ligne'}
            </p>
          </div>
        </div>
        <button
          className="text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded-full transition-colors"
          aria-label="Plus d'options"
        >
          <MoreVertical className="h-5 w-5" />
        </button>
      </div>

      {/* Messages List */}
      <div className="flex-1 p-4 overflow-y-auto space-y-2">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
      </div>

      {/* Message Input */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const message = formData.get('message') as string;
            if (message?.trim()) {
              onSendMessage(message.trim());
              e.currentTarget.reset();
            }
          }}
          className="flex items-center space-x-2"
        >
          <input
            type="text"
            name="message"
            placeholder="Écrire un message..."
            className="flex-1 border border-gray-300 dark:border-gray-600 rounded-full py-2 px-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent"
          />
          <button
            type="submit"
            className="bg-blue-500 dark:bg-blue-600 text-white rounded-full p-2.5 hover:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-colors"
            aria-label="Envoyer le message"
          >
            <Send className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
};