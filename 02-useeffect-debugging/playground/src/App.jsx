import { useEffect, useEffectEvent, useState } from "react";

export default function App() {
    const [count, setCount] = useState(1);

   /* BUG 01: INFINITE LOOP */
    useEffect(() => {
        setCount(count + 1);
    }, [count]);


    /* BUG 02: MISSING DEPENDENCIES */
    useEffect(() => {
        console.log("Count is", count);
    }, []);


    /* BUG 03: OVER-FETCHING DATA */
    useEffect(() => {
      fetch("/api/data")
        .then(res => res.json())
        .then(console.log("got data"));
    });

    /* BUG 04: STALE CLOSURE */
    useEffect(() => {
      const id = setInterval(() => {
        console.log(count);
      }, 1000);

      return () => clearInterval(id);
    }, []);

    /* BUG 05: DERIVED STATE IN useEffect */
    const [double, setDouble] = useState(0);

    useEffect(() => {
      setDouble(count * 2);
    }, [count]);

    /* BUG 06: MISSING CLEANUP */
    const handleResize = () => {
      console.log("Resized")
    }
    useEffect(() => {
      window.addEventListener("resize", handleResize);
    }, []);

    return (
        <div style={{ padding: 20 }}>
            <h2>useEffect Debugging</h2>
            <button onClick={() => setCount((c) => c + 1)}>
                Count: {count}
            </button>
        </div>
    );
}
