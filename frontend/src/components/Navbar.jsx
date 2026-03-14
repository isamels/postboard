import { AuthButtons } from "@/components/AuthButtons";

const destinations = [
	"Home",
	"Keyboards",
	"Communities",
	"Curations",
	"Marketplace",
	"Account",
];

export const Navbar = () => {
	const navItems = destinations.map((d) => (
		<li key={d} className="nav-item">
			<a
				className="nav-link"
				aria-current="page"
				href={`/${d === "Home" ? "" : d.toLowerCase()}`}
			>
				{d}
			</a>
		</li>
	));

	return (
		<nav className="navbar navbar-expand-lg bg-body-tertiary">
			<div className="container-fluid">
				<a className="navbar-brand" href="/">
					Database Application
				</a>

				<button
					className="navbar-toggler"
					type="button"
					data-bs-toggle="collapse"
					data-bs-target="#navbarSupportedContent"
					aria-controls="navbarSupportedContent"
					aria-expanded="false"
					aria-label="Toggle navigation"
				>
					<span className="navbar-toggler-icon"></span>
				</button>
				<div className="collapse navbar-collapse" id="navbarSupportedContent">
					<ul className="navbar-nav me-auto mb-2 mb-lg-0">{navItems}</ul>
					<AuthButtons />
				</div>
			</div>
		</nav>
	);
};
