export const Post = ({
	postId,
	timePosted,
	views,
	title,
	account,
	community,
	text,
	media,
	originalPostId,
}) => {
	const daysAgo = Math.floor(
		(new Date() - new Date(timePosted)) / (1000 * 60 * 60 * 24)
	);

	return (
		<a
			href={"/posts/" + postId + "?repost=" + !!originalPostId}
			className={"card text-decoration-none m-1"}
			style={{ width: "18rem" }}
		>
			<img src={media} className="card-img-top" />
			<div className="card-body">
				<h5 className="card-title">{title}</h5>
				<p className="card-text">{text}</p>
				<strong className="card-account">
					{originalPostId ? "↳↰ Reposted" : "Posted"} {account && " by " + account}
					{community && " in " + community} {!(account || community) && " on your profile"}
				</strong>
				<p>{views} views</p>
				<em>{daysAgo} days ago</em>
			</div>
		</a>
	);
};
