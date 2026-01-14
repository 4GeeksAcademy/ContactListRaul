import { useEffect } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { getContacts, deleteContact } from "../components/services/APIServices.js";
import { ContactCard } from "../components/ContactCard.jsx";

export const Home = () => {
    const { store, dispatch } = useGlobalReducer();

    useEffect(() => {
        getContacts(dispatch);
    }, []);

    const handleDelete = (id) => {
        if(window.confirm("Are you sure you want to delete this contact?")) {
            deleteContact(id, dispatch);
        }
    };

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-end mb-3">
                <Link to="/add" className="btn btn-success">
                    Add new contact
                </Link>
            </div>
            <div className="list-group">
                {store.contacts && store.contacts.length > 0 ? (
                    store.contacts.map(contact => (
                        <ContactCard 
                            key={contact.id} 
                            contact={contact} 
                            onDelete={handleDelete} 
                        />
                    ))
                ) : (
                    <div className="text-center p-3">
                        <p>No contacts found.</p>
                    </div>
                )}
            </div>
        </div>
    )
};