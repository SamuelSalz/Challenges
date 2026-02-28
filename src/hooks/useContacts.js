import { useEffect, useState } from "react";
import { initialContacts } from "../data/contacts";

export function useContacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setContacts(initialContacts);
      setLoading(false);
    }, 1500);
  }, []);

  const addContact = (contact) => {
    setContacts(prev => [...prev, contact]);
  };

  const deleteContact = (id) => {
    setContacts(prev => prev.filter(c => c.id !== id));
  };

  return { contacts, loading, addContact, deleteContact };
}