export const CommunityForm = ({ input, setInput }) => {

  const onChange = (e) => {
    const { name, value } = e.target;
    setInput((input) => ({
      ...input,
      [name]: value,
    }));
  };

	return (
		<div>
			<form>
        <div className="m-2">
          <label htmlFor="title">Name</label>
          <input
            type="text"
            name="name"
            id="name"
            value={input.name}
            onChange={onChange}
          />
        </div>

        <div className="m-2">
          <label htmlFor="description">Description</label>
          <textarea
            name="description"
            id="description"
            value={input.description}
            onChange={onChange}
          />
        </div>
			</form>
		</div>
	);
};
