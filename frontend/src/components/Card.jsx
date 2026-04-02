export const Card = ({ link, title, text, imgUrl, daysAgo }) => {
	return (
		<a
			href={link}
			className={"card text-decoration-none"}
			style={{ width: "18rem" }}
		>
			<img src={imgUrl} className="card-img-top"/>
			<div className="card-body">
				<h5 className="card-title">{title}</h5>
				<p className="card-text">{text}</p>
        {daysAgo !== null && daysAgo !== undefined &&
          <em>Created {daysAgo} days ago</em>
        }
			</div>
		</a>
	);
};
