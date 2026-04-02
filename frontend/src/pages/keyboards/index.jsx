import { Card } from "@/components/Card";
import { getKeyboards } from "@/services/keyboardService";
import { useEffect, useState } from "react";

export default function Page() {
	const [keyboards, setKeyboards] = useState([]);

	useEffect(() => {
		const initPage = async () => {
			const keyboards = await getKeyboards();

			setKeyboards(keyboards);
		};

		initPage();
	}, []);

	const keyboardCards = keyboards.map((k) => {
		const { keyboardId, name, brand, numKeys, price, description } = k;

		const title = `${brand} ${name}`;

		return (
			<Card
				key={keyboardId}
				link={`/keyboards/${keyboardId}`}
				title={title}
				text={description}
				imgUrl={
					"https://cdn.mos.cms.futurecdn.net/XCVB9qCBvYkPR3y28TbyxC-1200-80.jpg.webp"
				}
			/>
		);
	});

	return (
		<div>
			<h5>Keyboards</h5>
			<div className={"d-flex flex-wrap gap-1 mb-3"}>{keyboardCards}</div>
		</div>
	);
}
