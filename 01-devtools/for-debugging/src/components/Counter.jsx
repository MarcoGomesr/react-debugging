import { useState } from "react";
import User from "./User";

const Counter = () => {
    const [count, setCount] = useState(0);
    return (
        <div style={{ padding: 20 }}>
            <h1>React DevTools Crash Course</h1>
            <button onClick={() => setCount((c) => c + 1)}>
                Increment: {count}
            </button>

            <User name="Tapas" />
        </div>
    );
};

export default Counter;
