'use client';

import { useState } from 'react';
import { X, Search } from 'lucide-react';

interface NewChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (contactName: string) => void;
}

const mockContacts = ['Alice Martin', 'Bob Dupont', 'Charlie Bernard', 'Diane Moreau', 'Éric Lefebvre'];

export const NewChatModal = ({ isOpen, onClose, onCreate }: NewChatModalProps) => {
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const filteredContacts = mockContacts.filter((name) =>
    name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreate = () => {
    if (searchTerm.trim()) {
      onCreate(searchTerm.trim());
      setSearchTerm('');
      onClose();
    }
  };

  const handleSelectContact = (name: string) => {
    setSearchTerm(name);
  };

  return (
    // Overlay transparent (pas de bg-black)
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Nouvelle conversation
          </h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 transition-colors"
            aria-label="Fermer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative mb-4">
          <input
            type="text"
            placeholder="Rechercher un contact..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border border-gray-300 dark:border-gray-600 rounded-lg py-2 px-4 pl-10 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent"
          />
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400 dark:text-gray-500" />
        </div>

        <div className="space-y-2 max-h-60 overflow-y-auto">
          {filteredContacts.map((name) => (
            <div
              key={name}
              className="flex items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg cursor-pointer transition-colors"
              onClick={() => handleSelectContact(name)}
            >
              <div className="w-8 h-8 rounded-full bg-blue-500 dark:bg-blue-600 text-white flex items-center justify-center text-sm font-medium mr-3">
                {name.charAt(0)}
              </div>
              <span className="text-gray-900 dark:text-white">{name}</span>
            </div>
          ))}
          {filteredContacts.length === 0 && (
            <div className="p-2 text-gray-500 dark:text-gray-400 text-sm">
              Aucun contact trouvé
            </div>
          )}
        </div>

        <div className="mt-4 flex justify-end">
          <button
            onClick={handleCreate}
            disabled={!searchTerm.trim()}
            className="px-4 py-2 bg-blue-500 dark:bg-blue-600 text-white rounded-lg hover:bg-blue-600 dark:hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Créer
          </button>
        </div>
      </div>
    </div>
  );
};
