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
				<label htmlFor="title">Name</label>
				<input
					type="text"
					name="name"
					id="name"
					value={input.name}
					onChange={onChange}
				/>
        <label htmlFor="description">Description</label>
        <textarea
          name="description"
          id="description"
          value={input.description}
          onChange={onChange}
        />
			</form>
		</div>
	);
};
