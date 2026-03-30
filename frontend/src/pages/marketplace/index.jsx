import { Card } from "@/components/Card";
import { getMarketplaceItems } from "@/services/marketplaceItemsService";
import { useEffect, useState } from "react";

export default function Page() {
	const [marketplaceItems, setMarketplaceItems] = useState([]);

	useEffect(() => {
		const initPage = async () => {
			const marketplaceItems = await getMarketplaceItems();

			setMarketplaceItems(marketplaceItems);
		};

		initPage();
	}, []);

	const marketplaceItemCards = marketplaceItems.map((mi) => {
		const { itemId, title, description, isSelling, timeListed, price } = mi;

		const cardTitle = `${isSelling ? "Selling:" : "Buying"} ${title}, $${price}`;

		return (
			<Card
				key={itemId}
				link={`/marketplace/${itemId}`}
				title={cardTitle}
				text={description}
				imgUrl={
					"https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/24522989/H_Herrera_keyboard_buying_guide.jpg?quality=90&strip=all&crop=0%2C0%2C100%2C100&w=2400"
				}
			/>
		);
	});

	return (
		<div>
			<h5>Marketplace</h5>
			<div className={"d-flex flex-wrap gap-1 mb-3"}>
				{marketplaceItemCards}
			</div>
		</div>
	);
}
