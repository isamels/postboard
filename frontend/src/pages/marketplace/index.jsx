import { Card } from "@/components/Card";
import { getMarketplaceItems } from "@/services/marketplaceItemsService";
import { getKeyboardById } from "@/services/keyboardService";
import { useEffect, useState } from "react";

export default function Page() {
	const [marketplaceItems, setMarketplaceItems] = useState([]);

	useEffect(() => {
		const initPage = async () => {
			const marketplaceItems = await getMarketplaceItems();
      console.log(marketplaceItems);

      const withKeyboards = await Promise.all(
        marketplaceItems.map(async (item) => {
          try {
            const keyboard = await getKeyboardById(item.keyboardId);

            return {
							...item,
							keyboardName: keyboard[0].name
						};
          } catch (err) {
						return item;
					}
        })
      );
      console.log(withKeyboards);

			setMarketplaceItems(withKeyboards);
		};

		initPage();
	}, []);

	const marketplaceItemCards = marketplaceItems.map((mi) => {
		const { itemId, title, description, isSelling, timeListed, price, keyboardName } = mi;

		const subtitle = `${isSelling ? "Selling" : "Buying"} ${keyboardName} for $${price}`;

		return (
			<Card
				key={itemId}
				link={`/marketplace/${itemId}`}
				title={title}
        subtitle={subtitle}
				text={description}
        timeStamp={timeListed}
			/>
		);
	});

	return (
		<div>
			<img 
        src="https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/24522989/H_Herrera_keyboard_buying_guide.jpg" 
        className="img-fluid mb-3" 
        alt="Keyboard Cover" 
        style={{ width: '100%', maxHeight: '250px', objectFit: 'cover' }}
      />
			<h3 className="ms-1 mb-3">Marketplace</h3>
      <a className={"btn btn-primary ms-1 me-2"} href={"/marketplace/create"}>
				Create Listing
			</a>
			<div className={"d-flex flex-wrap gap-1 mb-3 mt-2"}>
				{marketplaceItemCards}
			</div>
		</div>
	);
}
