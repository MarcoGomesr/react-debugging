import { simulateExpensiveWork } from "../utils";
import React from "react";

const StatsPanel = React.memo(function StatsPanel({ users, theme, selectedUser }) {
    simulateExpensiveWork("StatsPanel");

    const totalScore = users.reduce((sum, u) => sum + u.score, 0);

    return (
        <div className="flex p-2 space-x-1 justify-center mb-3">
            <p className="p-1 border rounded">Theme: {theme}</p>
            <p className="p-1 border rounded">Total Users: {users.length}</p>
            <p className="p-1 border rounded">
                Average Score: {Math.round(totalScore / users.length)}
            </p>
            <p className="p-1 border rounded">
                Selected User Score:{" "}
                {selectedUser ? selectedUser.score : "None"}
            </p>
        </div>
    );
});

export default StatsPanel;
