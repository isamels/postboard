export const KeyboardSelectionForm = ({
    onAdd,
    onChange,
    input,
}) => {
    return (
        <div className="m-2">
            <form>
                <label htmlFor="logic">Logic:</label>
                <select
                    name="logic"
                    id="logic"
                    value={input.logic || ""}
                    onChange={onChange}
                    className="me-3"
                >
                    <option value={null}></option>
                    <option value="AND">AND</option>
                    <option value="OR">OR</option>
                </select>

                <label htmlFor="column">Column:</label>
                <select
                    name="column"
                    id="column"
                    value={input.column || ""}
                    onChange={onChange}
                    className="me-3"
                >
                    <option value={null}></option>
                    <option value="Name">Name</option>
                    <option value="Brand">Brand</option>
                    <option value="numKeys">Number of Keys</option>
                    <option value="Price">Price</option>
                    <option value="Description">Description</option>
                </select>

                <label htmlFor="value">Value:</label>
                <input
                    type="text"
                    name="value"
                    id="value"
                    value={input.value || ""}
                    onChange={onChange}
                    className="me-3 mb-2"
                />
            </form>
            <button
                className="btn btn-secondary"
                onClick={onAdd}
            >
                Add
            </button>
        </div>
    );
};