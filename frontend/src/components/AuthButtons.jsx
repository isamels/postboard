export const AuthButtons = () => {
	const handleClick = () => {
		console.log("Handle Logout");
	};

	return (
		<div>
			<a className={"btn btn-primary"} href={"/login"}>
				Login
			</a>
			<a className={"btn btn-danger"} onClick={handleClick}>
				Logout
			</a>
			<a className={"btn btn-secondary"} href={"/register"}>
				Register
			</a>
		</div>
	);
};
