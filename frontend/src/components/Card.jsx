export const Card = ({ link, title, subtitle, text, imgUrl, timeStamp }) => {
  const daysAgo = timeStamp
    ? Math.floor((new Date() - new Date(timeStamp)) / (1000 * 60 * 60 * 24))
    : null;

	return (
		<a
			href={link}
			className={"card text-decoration-none m-1"}
			style={{ width: "18rem" }}
		>
			<img src={imgUrl} className="card-img-top"/>
			<div className="card-body">
				<h5 className="card-title">{title}</h5>
				{subtitle && <h6 className="card-title">{subtitle}</h6>}
				<p className="card-text">{text}</p>
        {daysAgo !== null &&
          <em>Created {daysAgo} days ago</em>
        }
			</div>
		</a>
	);
};
