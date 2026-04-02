export const Keyboard = ({
	keyboardId,
	name,
	brand,
	numKeys,
	price,
	description,
}) => {
	return (
		<a
			href={"/keyboards/" + keyboardId}
			className={"card text-decoration-none"}
			style={{ width: "18rem" }}
		>
			<div className="card-body">
				<h5 className="card-title">{name} name</h5>
				<p className="card-text">{brand} brand</p>
				<p>
                    Number of keys: {numKeys}<br></br>
                    Price: ${price}
                </p>
				<em>{description} description</em>
			</div>
		</a>
	);
};
