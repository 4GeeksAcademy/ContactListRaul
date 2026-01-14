const USER_SLUG = "Naruto";
const BASE_URL = "https://playground.4geeks.com/contact/agendas";

//GET CONTACTS
export const getContacts = async (dispatch) => {
    try {
        const response = await fetch(`${BASE_URL}/${USER_SLUG}/contacts`);
        console.log(response);
        if (!response.ok) {
            createAgenda(); // Aquí sino hay ususario lo crea
            return [];
        }
        const data = await response.json();
        dispatch({ type: 'set_contacts', payload: data.contacts });
    } catch (error) {
        console.error("Error fetching contacts:", error);
    }
};

//CREATE AGENDA IF NOT EXISTS
const createAgenda = async () => {
    try {
        const response = await fetch(`${BASE_URL}/${USER_SLUG}`, {
            method: "POST"
        });
        console.log(response);
    } catch (error) {
        console.error("Error creating agenda:", error);
    }
};

//CREATE CONTACT
export const createContact = async (contact) => {
    try {
        const response = await fetch(`${BASE_URL}/${USER_SLUG}/contacts`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(contact)
        });
        return response.ok;
    } catch (error) {
        console.error("Error creating contact:", error);
        return false;
    }
};

// DELETE CONTACT
export const deleteContact = async (id, dispatch) => {
    try {
        const response = await fetch(`${BASE_URL}/${USER_SLUG}/contacts/${id}`, {
            method: "DELETE"
        });
        if (response.ok) {
            getContacts(dispatch);
        }
    } catch (error) {
        console.error("Error deleting contact:", error);
    }
};

// UPDATE CONTACT
export const updateContact = async (id, contact) => {
    try {
        const response = await fetch(`${BASE_URL}/${USER_SLUG}/contacts/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(contact)
        });
        return response.ok;
    } catch (error) {
        console.error("Error updating contact:", error);
        return false;
    }
};