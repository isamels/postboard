import { Keyboard } from "@/components/Keyboard";
import {
	getCurationById,
	getCurationItemsById,
} from "@/services/curationService";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function Page() {
	const router = useRouter();
	const { id } = router.query;

	const [curation, setCuration] = useState(null);
	const [keyboards, setKeyboards] = useState([]);

	useEffect(() => {
		const initPage = async () => {
			setCuration(await getCurationById(id));
			setKeyboards(await getCurationItemsById(id));
		};

		id && initPage().then();
	}, [id]);

	const keyboardCards = keyboards.map((k) => {
		const { keyboardId, name, brand, numKeys, price, description } = k;

		return (
			<Keyboard
				key={keyboardId}
				keyboardId={keyboardId}
				name={name}
				brand={brand}
				numKeys={numKeys}
				price={price}
				description={description}
			/>
		);
	});

	if (!curation) {
		return <></>;
	}

	return (
		<div>
			<h1 className="mb-3 ms-1">{curation.title}</h1>
			<h2>{curation.description}</h2>
			<div className={"d-flex flex-wrap gap-1 mt-2 mb-3"}>{keyboardCards}</div>
		</div>
	);
}
