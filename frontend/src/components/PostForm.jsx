export const PostForm = ({
	onSubmit,
	onChange,
	input,
	communities,
	isRepost,
	type,
}) => {
	return (
		<div>
			<form>
				<label htmlFor="title">Title:</label>
				<input
					type="text"
					name="title"
					id="title"
					value={input.title}
					onChange={onChange}
				/>
				{type != "repost" && !isRepost && (
					<>
						<label htmlFor="textBody">Description:</label>
						<textarea
							name="textBody"
							id="textBody"
							value={input.textBody || ""}
							onChange={onChange}
						/>
						<label htmlFor="media">Media:</label>
						<input
							type="text"
							name="media"
							id="media"
							value={input.media || ""}
							onChange={onChange}
						/>
					</>
				)}
				{type != "edit" && (
					<>
						<label htmlFor="communityId">Community:</label>
						<select
							name="communityId"
							id="communityId"
							value={input.communityId || ""}
							onChange={onChange}
						>
                            <option value={null}></option>
							{communities.map((c) => (
								<option value={c.communityId}>{c.name}</option>
							))}
						</select>
					</>
				)}
			</form>
			{type == "edit" ? (
				<a className={"btn btn-primary ms-1 mt-2"} onClick={onSubmit}>
					Update post
				</a>
			) : (
				<a className={"btn btn-primary m-2"} onClick={onSubmit} href={"/posts"}>
					Upload
				</a>
			)}

			{type == "create" && (
				<a className={"btn btn-secondary"} href={"/posts"}>
					Cancel
				</a>
			)}
		</div>
	);
};
