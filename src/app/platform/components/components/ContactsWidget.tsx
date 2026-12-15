// platform/components/components/ContactsWidget.tsx
import React from "react";

const ContactsWidget: React.FC = () => {
  const contacts = [
    { id: 1, name: "James Smith", time: "8 mins", avatar: "/img/aut2.png" },
    { id: 2, name: "Make Huck", avatar: "/img/aut2.png" },
    { id: 3, name: "Soham Pena", avatar: "/img/aut.png" },
    { id: 4, name: "Poyd Simmonds", avatar: "/img/aut2.png" },
    { id: 5, name: "Put Edwards", avatar: "/img/aut3.png" },
    { id: 6, name: "Adare Russell", avatar: "/img/aut2.png" },
    { id: 7, name: "Diane Miles", avatar: "/img/aut3.png" },
    { id: 8, name: "Rosemary Henry", avatar: "/avatars/rosemary.jpg" },
    { id: 9, name: "Serenity Hawkins", avatar: "/avatars/serenity.jpg" },
    { id: 10, name: "Jerome Cooper", avatar: "/avatars/jerome.jpg" },
    { id: 11, name: "Gloria Richards", avatar: "/avatars/gloria.jpg" },
    { id: 12, name: "Devon Pena", avatar: "/avatars/devon.jpg" },
    { id: 13, name: "Scarlett McCoy", avatar: "/avatars/scarlett.jpg" },
    { id: 14, name: "Savannah Fox", avatar: "/avatars/savannah.jpg" },
    { id: 15, name: "Gladys Black", avatar: "/avatars/gladys.jpg" },
    { id: 16, name: "Leslie Bell", avatar: "/avatars/leslie.jpg" },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4">
      <h3 className="font-semibold text-lg mb-4 text-gray-900 dark:text-gray-100">Contacts</h3>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {contacts.map((contact) => (
          <div key={contact.id} className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <img src={contact.avatar || "/avatars/default.jpg"} alt={contact.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="font-medium text-gray-900 dark:text-gray-100">{contact.name}</div>
                {contact.time && (
                  <div className="text-xs text-gray-500 dark:text-gray-400">{contact.time} ago</div>
                )}
              </div>
            </div>
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactsWidget;