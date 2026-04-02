export const KeyboardForm = ({
    onSubmit,
    onChange,
    input,
    type,
}) => {
    return (
        <div>
            <form>
                <div className="m-2">
                    <label htmlFor="name">Name: </label>
                    <input
                        type="text"
                        name="name"
                        id="name"
                        value={input.name || ""}
                        onChange={onChange}
                    />
                </div>

                <div className="m-2">
                    <label htmlFor="brand">Brand: </label>
                    <input
                        type="text"
                        name="brand"
                        id="brand"
                        value={input.brand || ""}
                        onChange={onChange}
                    />
                </div>

                <div className="m-2">
                    <label htmlFor="price">Price: </label>
                    <input
                        type="text"
                        name="price"
                        id="price"
                        value={input.price || ""}
                        onChange={onChange}
                    />
                </div>

                <div className="m-2">
                    <label htmlFor="numKeys">Number of keys: </label>
                    <input
                        type="text"
                        name="numKeys"
                        id="numKeys"
                        value={input.numKeys || ""}
                        onChange={onChange}
                    />
                </div>

                <div className="m-2">
                    <label htmlFor="description">Description:    </label>
                    <input
                        type="text"
                        name="description"
                        id="description"
                        value={input.description || ""}
                        onChange={onChange}
                    />
                </div>
                <p>before form</p>
            </form>
            <p>after form</p>
            {type == "edit" ? (
				<a className={"btn btn-primary"} onClick={onSubmit}>
					Update keyboard
				</a>
			) : (
				<a className={"btn btn-primary me-2"} onClick={onSubmit} href={"/keyboards"}>
					Upload
				</a>
			)}

			{type == "create" && (
				<a className={"btn btn-secondary"} href={"/keyboards"}>
					Cancel
				</a>
			)}
        </div>
    )
}