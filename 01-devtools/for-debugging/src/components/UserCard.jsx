import React from "react";
import { isPrimeUser, simulateExpensiveWork } from "../utils";

const UserCard = React.memo(function UserCard({ user, onClick }) {
    simulateExpensiveWork("UserCard");

    const isPrime = isPrimeUser(user.id);

    return (
        <li
            className="rounded m-2 w-96 cursor-pointer list-none"
            onClick={() => onClick(user)}
            style={{
                padding: 6,
                marginBottom: 4,
                border: "1px solid #ccc",
                background: isPrime ? "green" : "",
            }}
        >
            {user.name} — Score: {user.score}
        </li>
    );
});

export default UserCard;
