export default function Filters({ minScore, onChange }) {
    return (
        <div className="ml-2">
            <label>
                Min Score:
                <input
                    className="border rounded p-1 ml-1"
                    type="number"
                    value={minScore}
                    onChange={(e) => onChange(Number(e.target.value))}
                />
            </label>
        </div>
    );
}
