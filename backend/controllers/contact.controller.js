import Contact from "../models/contact.model.js";

//  Add a new contact message
export const addContact = async (req, res) => {
    try {
        const { name, email, message } = req.body;

        const newContact = await Contact.create({ name, email, message });

        return res.status(201).json({
            data: newContact,
            message: "Message sent successfully",
            success: true,
        });
    } catch (error) {
        return res.status(500).json({ message: error.message, success: false });
    }
};

// Get all contact messages
export const getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find();
        return res.status(200).json({
            data: contacts,
            message: "Contacts fetched successfully",
            success: true,
        });
    } catch (error) {
        return res.status(500).json({ message: error.message, success: false });
    }
};

// Get a single contact message by ID
export const getContact = async (req, res) => {
    try {
        const contactId = req.params.contact_id
        const contact = await contactModel.findOne({ _id: contactId });

        if (!contact) {
            return res.status(404).json({
                message: "Message not found",
                success: false
            });
        }

        return res.status(200).json({
            data: contact,
            message: "Message fetched successfully",
            success: true,
        });
    } catch (error) {
        return res.status(500).json({ message: error.message, success: false });
    }
};

// Delete a contact message
export const deleteContact = async (req, res) => {
    try {
        const contactId = req.params.contact_id;
        const deleteContact = await contactModel.deleteOne({ _id: contactId });


        if (deleteContact.deletedCount > 0) {
            return res.status(200).json({ 
                message: "Message deleted successfully", 
                success: true });
        }
        return res.status(400).json({ 
            message: "Message not found", 
            success: false });

    } catch (error) {
        return res.status(500).json({ message: error.message, success: false });
    }
};
