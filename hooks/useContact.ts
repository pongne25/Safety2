import { useContext } from 'react';
import { ContactContext } from '@/contexts/ContactContext';

/**
 * Hook personnalisé permettant
 * d'accéder facilement aux contacts.
 */
export function useContacts() {
  const context = useContext(ContactContext);

  if (!context) {
    throw new Error(
      'useContacts doit être utilisé dans ContactProvider',
    );
  }

  return context;
}