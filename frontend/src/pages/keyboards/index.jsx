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

		return (
			<Keyboard
                keyboardId={keyboardId}
                name={name}
                brand={brand}
                numKeys={numKeys}
                price={price}
	            description={description}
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
			<h3 className="mb-3 ms-1">Keyboards</h3>
            <a className={"btn btn-primary ms-1 me-2"} href={"/keyboards/create"}>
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
			<div className={"d-flex flex-wrap gap-1 mt-2 mb-3"}>{keyboardCards}</div>
		</div>
	);
}
