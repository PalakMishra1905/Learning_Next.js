"use client";

import { useState } from "react";

export default function FilterUsers({ users = [] }) {
    
    const [searchTerm, setSearchTerm] = useState("");

    const filteredUsers = users.filter((user) => {
        return user.name.toLowerCase().includes(searchTerm.toLowerCase());
    });

    return (
        <div>
            <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            <ul>
                {filteredUsers.map((user) => {
                    return <li key={user.id}>{user.name}</li>;
                })}
            </ul>
        </div>
    );
}