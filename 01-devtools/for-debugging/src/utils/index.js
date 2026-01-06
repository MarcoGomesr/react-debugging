export function simulateExpensiveWork(label = "expensive-work", ms = 6) {
    const start = performance.now();

    while (performance.now() - start < ms) {
        // Intentionally blocking the main thread
        // Used ONLY for profiling and debugging demos
    }

    console.debug(`[simulate] ${label} took ~${ms}ms`);
}

export function isPrimeUser(id) {
    if (id <= 1) return false;
    for (let i = 2; i < id; i++) {
        if (id % i === 0) return false;
    }
    return true;
}
