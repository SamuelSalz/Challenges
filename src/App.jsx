import "./App.css";
import Loader from "./components/Loader";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import { useContacts } from "./hooks/usecontacts";

function App() {
  const { contacts, loading, addContact, deleteContact } = useContacts();

  return (
    <div>
      <header className="app-header">
        <h1 className="app-title">Contact Manager</h1>
        <p className="app-subtitle">Organiza tus contactos fácilmente</p>
      </header>

      {loading ? (
        <Loader />
      ) : (
        <>
          <ContactForm onAdd={addContact} />
          <ContactList contacts={contacts} onDelete={deleteContact} />
        </>
      )}
    </div>
  );
}

export default App;