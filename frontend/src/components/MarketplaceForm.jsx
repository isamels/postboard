export const MarketplaceForm = ({
	onSubmit,
	onChange,
	input,
  keyboards
}) => {
	return (
		<div>
			<form>
        <div className="m-2">
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            name="title"
            id="title"
            value={input.title}
            onChange={onChange}
          />
        </div>
        
				<div className="m-2">
          <label htmlFor="description">Description:</label>
          <textarea
            name="description"
            id="description"
            value={input.description}
            onChange={onChange}
          />
        </div>

        <div className="m-2">
          <label htmlFor="keyboardId">Type:</label>
          <select
            name="isSelling"
            id="isSelling"
            value={input.isSelling}
            onChange={onChange}
          >
            <option value={true}>Selling</option>
            <option value={false}>Buying</option>
          </select>
        </div>

        <div className="m-2">
          <label htmlFor="price">Price:</label>
          <input
            type="number"
            name="price"
            id="price"
            value={input.price}
            onChange={onChange}
          />
        </div>
        
        {keyboards &&
          <div className="m-2">
            <label htmlFor="keyboardId">Keyboard:</label>
            <select
              name="keyboardId"
              id="keyboardId"
              value={input.keyboardId}
              onChange={onChange}
            >
              <option value={null}></option>
              {keyboards.map((k) => (
                <option value={k.keyboardId}>{k.name}</option>
              ))}
            </select>
          </div>
        }
			</form>
      <a className={"btn btn-success ms-1 mt-2"} onClick={onSubmit}>
        Upload listing
      </a>

      <a className={"btn btn-outline-danger ms-1 mt-2"} href={"/marketplace"}>
        Cancel
      </a>
		</div>
	);
};
