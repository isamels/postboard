import Image from "next/image";

export const Card = ({ link, title, text, imgUrl }) => {
	return (
		<a
			href={link}
			className={"card text-decoration-none"}
			style={{ width: "18rem" }}
		>
			<img src={imgUrl} className="card-img-top" alt="Picture of a keyboard" />
			<div className="card-body">
				<h5 className="card-title">{title}</h5>
				<p className="card-text">{text}</p>
			</div>
		</a>
	);
};
