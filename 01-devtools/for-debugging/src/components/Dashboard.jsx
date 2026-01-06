import { useCallback, useMemo, useState } from "react";
import Filters from "./Filters";
import StatsPanel from "./StatsPanel";
import UserList from "./UserList";

export default function Dashboard() {
    const [users] = useState(
        Array.from({ length: 250 }, (_, i) => ({
            id: i,
            name: `User ${i}`,
            score: Math.floor(Math.random() * 100),
        }))
    );

    const [theme, setTheme] = useState("light");
    const [selectedUser, setSelectedUser] = useState(null);
    const [minScore, setMinScore] = useState(50);

    const filteredUsers = useMemo(() => {
        return users.filter((u) => u.score >= minScore);
    }, [users, minScore]);

    const handleSelect = useCallback((user) => {
        setSelectedUser(user);
    }, []);

    return (
        <div className="flex flex-col">
            <nav className="flex justify-between p-2 mb-3 bg-slate-800">
                <h1 className="text-4xl">User Insights Dashboard</h1>

                <div className="flex mx-1 space-x-2">
                    <button
                        className="bg-teal-800 p-1 rounded cursor-pointer"
                        onClick={() =>
                            setTheme((t) => (t === "light" ? "dark" : "light"))
                        }
                    >
                        Toggle Theme
                    </button>

                    <Filters minScore={minScore} onChange={setMinScore} />
                </div>
            </nav>

            <StatsPanel
                users={filteredUsers}
                theme={theme}
                selectedUser={selectedUser}
            />

            <UserList
                users={filteredUsers}
                onSelect={handleSelect}
            />

            <div className="text-5xl text-center m-2">
                {selectedUser && <p>Selected: {selectedUser.name}</p>}
            </div>
        </div>
    );
}
