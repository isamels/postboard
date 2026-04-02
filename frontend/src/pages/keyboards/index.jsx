import { Card } from "@/components/Card";
import { Keyboard } from "@/components/Keyboard";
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
			<Keyboard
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
            <img 
            src="https://cdn.thewirecutter.com/wp-content/media/2025/12/BEST-MECHANICAL-KEYBOARDS-2048px-TOP-ART-2X1-V2.jpg?width=2048&quality=75&crop=2:1&auto=webp" 
            className="img-fluid mb-3" 
            alt="Keyboard Cover" 
            style={{ width: '100%', maxHeight: '250px', objectFit: 'cover' }}
        />
			<h5 className="mb-3">Keyboards</h5>
            <a className={"btn btn-primary me-2"} href={"/keyboards/create"}>
				Create Keyboard
			</a>
            <a className={"btn btn-primary me-2"} href={"/keyboards/filter"}>
				Find By Filtering
			</a>
            <a className={"btn btn-primary me-2"} href={"/keyboards/projection"}>
				Show Columns
			</a>
            <a className={"btn btn-primary"} href={"/keyboards/aggregation"}>
				Get Aggregated Results
			</a>
			<div className={"d-flex flex-wrap gap-1 mb-3"}>{keyboardCards}</div>
		</div>
	);
}
