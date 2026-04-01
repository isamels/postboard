import { Card } from "@/components/Card";
import { getCurations } from "@/services/curationService";
import { useEffect, useState } from "react";

export default function Page() {
	const [curations, setCurations] = useState([]);

	useEffect(() => {
		const initPage = async () => {
			const curations = await getCurations();

			setCurations(curations);
		};

		initPage();
	}, []);

	const curationCards = curations.map((c) => {
		const { curationId, title, description } = c;

		return (
			<Card
				key={curationId}
				link={`/curations/${curationId}`}
				title={title}
				text={description}
				imgUrl={
					"https://peterxjang.com/img/small-keyboard-collection.jpg#medium"
				}
			/>
		);
	});

	return (
		<div>
			<h5>Curations</h5>
			<div className={"d-flex flex-wrap gap-1 mb-3"}>{curationCards}</div>
		</div>
	);
}
