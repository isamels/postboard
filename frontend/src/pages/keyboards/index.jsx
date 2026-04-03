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
            src="https://mech.land/cdn/shop/products/cbx-zzz-4_aab2b06d-24d5-4527-99d6-d1867e11bc4c.jpg" 
            className="img-fluid mb-3" 
            alt="Keyboard Cover" 
            style={{ width: '100%', maxHeight: '250px', objectFit: 'cover' }}
        />
			<h3 className="mb-3 ms-1">Keyboards</h3>
            <a className={"btn btn-primary ms-1 me-2"} href={"/keyboards/create"}>
				Create Keyboard
			</a>
            <a className={"btn btn-outline-warning me-2"} href={"/keyboards/filter"}>
				Filter Keyboards
			</a>
            <a className={"btn btn-outline-light me-2"} href={"/keyboards/projection"}>
				View Attributes
			</a>
            <a className={"btn btn-outline-info"} href={"/keyboards/aggregation"}>
				Get Statistics
			</a>
			<div className={"d-flex flex-wrap gap-1 mt-2 mb-3"}>{keyboardCards}</div>
		</div>
	);
}
