'use client';

import { Message } from '@/lib/types/chat.types';
import { cn } from '@/lib/utils';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble = ({ message }: MessageBubbleProps) => {
  const { text, timestamp, isSentByUser } = message;

  return (
    <div className={cn('mb-4 flex', isSentByUser && 'justify-end')}>
      <div
        className={cn(
          'max-w-xs lg:max-w-md rounded-lg p-3 shadow-sm',
          isSentByUser
            ? 'bg-blue-500 text-white'
            : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200'
        )}
      >
        <p className="text-sm">{text}</p>
        <p
          className={cn(
            'text-xs mt-1',
            isSentByUser ? 'text-blue-100' : 'text-gray-400 dark:text-gray-500'
          )}
        >
          {timestamp}
        </p>
      </div>
    </div>
  );
};