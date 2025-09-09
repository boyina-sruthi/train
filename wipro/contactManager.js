var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var ContactManager = /** @class */ (function () {
    function ContactManager() {
        this.contacts = [];
        this.nextId = 1;
    }
    ContactManager.prototype.addContact = function (contact) {
        var newContact = __assign({ id: this.nextId++ }, contact);
        this.contacts.push(newContact);
        console.log("Contact added successfully! [ID: ".concat(newContact.id, "]"));
    };
    ContactManager.prototype.viewContacts = function () {
        return this.contacts;
    };
    ContactManager.prototype.modifyContact = function (id, updatedContact) {
        var contact = this.contacts.find(function (c) { return c.id === id; });
        if (!contact) {
            console.error("Error: Contact with ID ".concat(id, " does not exist."));
            return;
        }
        Object.assign(contact, updatedContact);
        console.log("Contact with ID ".concat(id, " modified successfully!"));
    };
    ContactManager.prototype.deleteContact = function (id) {
        var index = this.contacts.findIndex(function (c) { return c.id === id; });
        if (index === -1) {
            console.error("Error: Contact with ID ".concat(id, " does not exist."));
            return;
        }
        this.contacts.splice(index, 1);
        console.log("Contact with ID ".concat(id, " deleted successfully!"));
    };
    return ContactManager;
}());
// Testing
var manager = new ContactManager();
manager.addContact({ name: "John Doe", email: "john@example.com", phone: "1234567890" });
manager.addContact({ name: "Jane Smith", email: "jane@example.com", phone: "0987654321" });
console.log("All Contacts:", manager.viewContacts());
manager.modifyContact(1, { email: "john.doe@newdomain.com" });
manager.modifyContact(5, { email: "notfound@none.com" }); // Error case
manager.deleteContact(2);
manager.deleteContact(4); // Error case
console.log("Final Contacts:", manager.viewContacts());
