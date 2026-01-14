import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { createContact, updateContact } from "../components/services/APIServices";

export const AddContact = () => {
    const { store } = useGlobalReducer(); // Traigo el almacén de contactos
    const navigate = useNavigate();       // Es como unbotón de ir atrás 
    const { id } = useParams();           // Lee el id de la URL si estoy editando

    // Estado para los inputs del formulario
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");

    //Si hay un ID en la URL, rellenamos el formulario con los datos del contacto
    useEffect(() => {
        if (id && store.contacts.length > 0) {
            const contactToEdit = store.contacts.find(c => c.id == id);
            if (contactToEdit) {
                setName(contactToEdit.name);
                setEmail(contactToEdit.email);
                setPhone(contactToEdit.phone);
                setAddress(contactToEdit.address);
            }
        }
    }, [id, store.contacts]);

    // función que se ejecuta al pulsar "Save"
    const saveContact = async (e) => {
        e.preventDefault(); // Evita que la página se recargue
        
        const infoContacto = { name, email, phone, address };

        if (id) {
            await updateContact(id, infoContacto);
        } else {
            await createContact(infoContacto);
        }

        navigate("/");
    };

    return (
        <div className="container mt-5">
            <h1 className="text-center">{id ? "Editar Contacto" : "Añadir nuevo contacto"}</h1>
            <form onSubmit={saveContact}>
                <div className="mb-3">
                    <label>Nombre Completo</label>
                    <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre" />
                </div>
                <div className="mb-3">
                    <label>Email</label>
                    <input className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
                </div>
                <div className="mb-3">
                    <label>Teléfono</label>
                    <input className="form-control" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Teléfono" />
                </div>
                <div className="mb-3">
                    <label>Dirección</label>
                    <input className="form-control" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Dirección" />
                </div>
                <button type="submit" className="btn btn-primary w-100">Guardar</button>
                <Link to="/" className="d-block mt-3 text-center">Volver a la lista</Link>
            </form>
        </div>
    );
};