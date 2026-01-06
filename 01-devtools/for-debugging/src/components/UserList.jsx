import UserCard from "./UserCard";
import React from "react";

const UserList = React.memo(function UserList({ users, onSelect }) {
    return (
        <div className="flex flex-col">
            <h2 className="text-3xl p-2">User List</h2>
            <ul className="flex flex-wrap justify-center">
                {users.map((user) => (
                    <UserCard key={user.id} user={user} onClick={onSelect} />
                ))}
            </ul>
        </div>
    );
});

export default UserList;
