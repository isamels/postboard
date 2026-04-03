import { ErrorMessage } from "@/components/ErrorMessage";
import { KeyboardSelectionForm } from "@/components/KeyboardSelectionForm";
import { projectKeyboards } from "@/services/keyboardService";
import { useState } from "react";

export default function Page() {
    const [error, setError] = useState("");
    const [input, setInput] = useState({ column: "" });
    const [selectedCol, setSelectedCol] = useState([]);
    const [results, setResults] = useState([]);
    const [showResult, setShowResult] = useState(false);

    const onChange = async (e) => {
        const { name, value } = e.target;

        if (error)
            setError("");

        const stateKey = name === "attribute" ? "column" : name;

        setInput((input) => ({
            ...input,
            [stateKey]: value,
        }));
    };

    const onAdd = async (e) => {
        if (!input.column) {
            setError("Missing attribute to select!");
            return;
        }
        if (selectedCol.includes(input.column)) {
            setError(`Invalid attribute: ${input.column} is already selected!`);
            return;
        }
        setSelectedCol((prev) => [...prev, input.column]);
        setInput({ column: "" });
        setError("");
    };

    const onSubmit = async (e) => {
        try {
            const data = await projectKeyboards(selectedCol);
            setResults(data);
            setShowResult(true);
        } catch (err) {
            console.log(err);
        }
    };

    const onRedo = () => {
        setSelectedCol([]);
        setResults([]);
        setInput({ column: "" });
        setError("");
        setShowResult(false);
    };

    return (
        <div>
            <p className="m-2">Select the attributes to view in order</p>

            <div className="mb-3" style={{ minHeight: '20px' }}>
                <ErrorMessage message={error} />
            </div>

            <div>
                <KeyboardSelectionForm
                    onAdd={onAdd}
                    onChange={onChange}
                    input={input}
                    type="select"
                />
            </div>

            <div>
                <h4 className="m-2">Selected Attributes: </h4>
                <div>
                    {selectedCol.length === 0 ? (
                        <em className="text-muted m-2">No attributes selected yet...</em>
                    ) : (
                        <div className="d-flex flex-wrap gap-2 m-2">
                            {selectedCol.map((col, i) => (
                                <span key={i} className="badge bg-secondary p-2">
                                    <span>{col === "numKeys" ? "Number of Keys" : col}</span>        
                                </span>
                            ))}
                        </div>
                    )}
                </div>
                <button
                    className="btn btn-primary m-2"
                    onClick={onSubmit}
                >
                    View
                </button>
                <button
                    className="btn btn-danger"
                    onClick={onRedo}
                >
                    Redo Selection
                </button>
            </div>

            <div>
                <h4 className="m-2">Results: </h4>
                <div className="container mt-3">
                    <table className="table table-striped border">
                    <thead className="table-dark">
                            <tr>
                                {showResult && selectedCol.map(col => (
                                    <th key={col}>{col === "numKeys" ? "Number of Keys" : col}</th>
                                ))}
                            </tr>
                        </thead>
                       <tbody>
                            {results.length > 0 ? (
                                results.map((row, i) => (
                                <tr key={i}>
                                    {selectedCol.map(col => (
                                        <td key={col}>{row[col.toLowerCase()] || row[col]}</td>
                                    ))}
                                </tr>
                            ))) : (
                                <tr>
                                    <td colSpan={selectedCol.length || 1} className="text-center text-muted">
                                        No data projected yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                <a className="btn btn-secondary m-2 mb-5" href="/keyboards">Back</a>
            </div>
        </div>
    );
};