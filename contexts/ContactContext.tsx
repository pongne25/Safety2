import React, {
  createContext,
  useState,
  ReactNode,
  useEffect,
} from "react";

import { Contact } from "@/types/contact";
import { useAuth } from "@/hooks/useAuth";

import { createContact } from "@/services/contacts/createContact";
import { getContacts } from "@/services/contacts/getContacts";
import { updateContact as updateContactDB } from "@/services/contacts/updateContact";
import { deleteContact as deleteContactDB } from "@/services/contacts/deleteContact";

interface ContactContextType {
  contacts: Contact[];
  loading: boolean;

  addContact: (contact: Contact) => Promise<void>;
  updateContact: (contact: Contact) => Promise<void>;
  deleteContact: (id: string) => Promise<void>;
}

export const ContactContext =
  createContext<ContactContextType | undefined>(undefined);

export function ContactProvider({
  children,
}: {
  children: ReactNode;
}) {
  const {
  user,
  loading: authLoading,
} = useAuth();

const [contacts, setContacts] = useState<Contact[]>([]);
const [loading, setLoading] = useState(true);

  // Charger les contacts de l'utilisateur connecté
  useEffect(() => {
    async function loadContacts() {
      if (authLoading) {
        return;
      }
      if (authLoading) {
        return;
      }
      if (!user?.uid) {
        setContacts([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        const data = await getContacts(user.uid);

        setContacts(data);
      } catch (error) {
        console.error(
          "Erreur chargement contacts:",
          error
        );
      } finally {
        setLoading(false);
      }
    }

    loadContacts();
  }, [user?.uid, authLoading]);

  // Ajouter
  async function addContact(contact: Contact) {
    console.log("CONTACT - Auth user:", user);

    if (!user?.uid) {
      throw new Error("Utilisateur non connecté");
    }

    const contactToSave: Contact = {
      ...contact,
      ownerId: user.uid,
    };

    await createContact(contactToSave);

    setContacts((previous) => [
      ...previous,
      contactToSave,
    ]);
  }

  // Modifier
  async function updateContact(
    updatedContact: Contact
  ) {
    if (!user?.uid) {
      throw new Error("Utilisateur non connecté");
    }

    await updateContactDB(updatedContact);

    setContacts((previous) =>
      previous.map((contact) =>
        contact.id === updatedContact.id
          ? updatedContact
          : contact
      )
    );
  }

  // Supprimer
  async function deleteContact(id: string) {
    if (!user?.uid) {
      throw new Error("Utilisateur non connecté");
    }

    await deleteContactDB(id);

    setContacts((previous) =>
      previous.filter(
        (contact) => contact.id !== id
      )
    );
  }

  return (
    <ContactContext.Provider
      value={{
        contacts,
        loading,
        addContact,
        updateContact,
        deleteContact,
      }}
    >
      {children}
    </ContactContext.Provider>
  );
}