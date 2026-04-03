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
        
				{type != "repost" && !isRepost && (
					<>
            <div className="m-2">
              <label htmlFor="textBody">Description:</label>
              <textarea
                name="textBody"
                id="textBody"
                value={input.textBody || ""}
                onChange={onChange}
              />
            </div>

            <div className="m-2">
              <label htmlFor="media">Media:</label>
              <input
                type="text"
                name="media"
                id="media"
                value={input.media || ""}
                onChange={onChange}
              />
            </div>
					</>
				)}
				{type != "edit" && (
					<>
            <div className="m-2">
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
            </div>
					</>
				)}
			</form>
			{type == "edit" ? (
				<a className={"btn btn-success ms-1 mt-2"} onClick={onSubmit}>
					Update post
				</a>
			) : (
				<a className={"btn btn-success ms-1 mt-2"} onClick={onSubmit}>
					Upload
				</a>
			)}

			{type == "create" && (
				<a className={"btn btn-outline-danger"} href={"/posts"}>
					Cancel
				</a>
			)}
		</div>
	);
};
