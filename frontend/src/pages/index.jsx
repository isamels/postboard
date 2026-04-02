export default function Page() {
	return (
		<div className={"p-2"}>
			<div className="px-4 py-5 my-5 text-center">
				<img className="d-block mx-auto mb-4" src="/keyboard.png" width="80" />
				<h1 className="display-5 fw-bold text-body-emphasis">
					Database Application
				</h1>
				<div className="col-lg-6 mx-auto">
					<p className="lead mb-4">
						Our project is a social platform for those with a shared interest in
						custom keyboards. It includes social features such as generating and
						consuming user created content, group interactions, a marketplace
						for buying and selling items, as well as an integrated private
						messaging system to facilitate user to user interaction.
					</p>
					<div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
						<a
							className="btn btn-primary btn-lg px-4 gap-3"
							href={"/keyboards"}
						>
							Keyboards
						</a>
						<a className="btn btn-info btn-lg px-4" href={"/communities"}>
							Communities
						</a>
					</div>
				</div>
			</div>
		</div>
	);
}
