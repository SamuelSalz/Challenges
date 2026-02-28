export default function ContactList({ contacts, onDelete }) {
    const getInitials = (name) => {
        return name
            .split(" ")
            .slice(0, 2)
            .map((w) => w[0]?.toUpperCase() ?? "")
            .join("");
    };

    return (
        <div className="contact-list-wrapper">
            <div className="contact-list-header">
                <h2>Contactos</h2>
                <span className="contact-count">{contacts.length}</span>
            </div>

            {contacts.length === 0 ? (
                <div className="glass-card contact-empty">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                    <p>No hay contactos aún.<br />¡Agrega el primero!</p>
                </div>
            ) : (
                <div className="contact-list">
                    {contacts.map((contact) => (
                        <div key={contact.id} className="contact-item">
                            <div className="contact-avatar">{getInitials(contact.name)}</div>
                            <div className="contact-info">
                                <p className="contact-name">{contact.name}</p>
                                <p className="contact-phone">{contact.phone}</p>
                            </div>
                            <button
                                className="btn-delete"
                                onClick={() => onDelete(contact.id)}
                                title="Eliminar contacto"
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="3 6 5 6 21 6" />
                                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                    <path d="M10 11v6M14 11v6" />
                                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                                </svg>
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
