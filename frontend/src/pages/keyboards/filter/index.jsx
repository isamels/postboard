import { ErrorMessage } from "@/components/ErrorMessage";
import { Keyboard } from "@/components/Keyboard";
import { KeyboardSelectionForm } from "@/components/KeyboardSelectionForm";
import { selectKeyboards } from "@/services/keyboardService";
import { useState } from "react";

export default function Page() {
    const [error, setError] = useState("");
    const [input, setInput] = useState({
        logic: null,
        column: "",
        value: "",
    });
    const [addedQueries, setAddedQueries] = useState({
        logic: null,
        children: [],
    });
    const [results, setResults] = useState([]);

    const columns = [
        "name",
        "brand",
        "price",
        "numkeys",
        "description"
    ];

    const stringCol = ["Name", "Brand", "Description"];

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
        const isFirst = addedQueries.children.length === 0;

        if (!isFirst && !input.logic) {
            setError("Missing logic operator (AND/OR) for this rule!");
            return;
        }
        if (!input.column) {
            setError("Missing attribute to filter by!");
            return;
        }
        if (!columns.includes(input.column.toLowerCase())) {
            setError("Invalid attribute to filter by!");
            return;
        }
        if (!input.value) {
            setError("Missing value!");
            return;
        }
        if (!stringCol.includes(input.column) && isNaN(input.value)) {
            setError(`Invalid value: ${input.column} requires a number input!`);
            return;
        }

        const newRule = {
            logic: isFirst? null : input.logic,
            column: input.column,
            value: input.value,
        }

        setAddedQueries((prev) => ({
            ...prev,
            children: [...prev.children, newRule],
        }))

        setInput({ logic: null, column: "", value: "" });
        setError("");
    }

    const onSubmit = async (e) => {
        try {
            const data = await selectKeyboards(addedQueries);
            setResults(data);
        } catch (err) {
            console.log(err);
        }
    };

    const onRedo = async (e) => {
        setAddedQueries({
            logic: null,
            children: [],
        });
        
        setInput({ logic: null, column: "", value: "" });
        setError("");
    };

    const keyboardCards = results.map((k) => {
		const { keyboardId, name, brand, numKeys, price, description } = k;

		return (
			<Keyboard
                keyboardId={keyboardId}
                name={name}
                brand={brand}
                numKeys={numKeys}
                price={price}
	            description={description}
			/>
		);
	});

    return (
        <div>
            <p className="m-2">Filter Keyboards Here</p>

            <div className="mb-3" style={{ minHeight: '20px' }}>
                <ErrorMessage message={error} />
            </div>

            <div>
                <KeyboardSelectionForm
                    onAdd={onAdd}
                    onChange={onChange}
                    input={input}
                    type="filter"
                />
            </div>

            <div>
                <h4 className="m-2">Current Query: </h4>
                <div>
                    {addedQueries.children.length === 0 ? (
                        <em className="text-muted m-2">No rules added yet...</em>
                    ) : (
                        <div className="d-flex flex-wrap gap-2 m-2">
                            {addedQueries.children.map((query, i) => (
                                <span key={i} className="badge bg-secondary p-2">
                                    {query.logic && <span className="text-warning me-1">{query.logic}</span>}
                                    <span>{query.column === "NumKeys" ? "Number of Keys" : query.column}</span>
                                    <span className="mx-1">=</span>
                                    <span>
                                        {stringCol.includes(query.column)? `'${query.value}'` : query.value}
                                    </span>            
                                </span>
                            ))}
                        </div>
                    )}
                </div>
                <button
                    className="btn btn-primary m-2"
                    onClick={onSubmit}
                >
                    Filter
                </button>
                <button
                    className="btn btn-danger"
                    onClick={onRedo}
                >
                    Redo Query
                </button>
            </div>

            <div>
                <h4 className="m-2">Results:</h4>
                <div className={"d-flex flex-wrap gap-1 mt-2 mb-3"}>{keyboardCards}</div>
            </div>
        </div>
        
    );
};