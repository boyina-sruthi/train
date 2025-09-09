interface Contact {
    id: number;
    name: string;
    email: string;
    phone: string;
}

class ContactManager {
    private contacts: Contact[] = [];
    private nextId: number = 1;

    addContact(contact: Omit<Contact, "id">): void {
        const newContact: Contact = { id: this.nextId++, ...contact };
        this.contacts.push(newContact);
        console.log(`Contact added successfully! [ID: ${newContact.id}]`);
    }

    viewContacts(): Contact[] {
        return this.contacts;
    }

    modifyContact(id: number, updatedContact: Partial<Contact>): void {
        const contact = this.contacts.find(c => c.id === id);
        if (!contact) {
            console.error(`Error: Contact with ID ${id} does not exist.`);
            return;
        }
        Object.assign(contact, updatedContact);
        console.log(`Contact with ID ${id} modified successfully!`);
    }

    deleteContact(id: number): void {
        const index = this.contacts.findIndex(c => c.id === id);
        if (index === -1) {
            console.error(`Error: Contact with ID ${id} does not exist.`);
            return;
        }
        this.contacts.splice(index, 1);
        console.log(`Contact with ID ${id} deleted successfully!`);
    }
}

// Testing
const manager = new ContactManager();

manager.addContact({ name: "John Doe", email: "john@example.com", phone: "1234567890" });
manager.addContact({ name: "Jane Smith", email: "jane@example.com", phone: "0987654321" });

console.log("All Contacts:", manager.viewContacts());

manager.modifyContact(1, { email: "john.doe@newdomain.com" });
manager.modifyContact(5, { email: "notfound@none.com" }); // Error case

manager.deleteContact(2);
manager.deleteContact(4); // Error case

console.log("Final Contacts:", manager.viewContacts());
