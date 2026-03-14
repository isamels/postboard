import { Card } from "@/components/Card";

export default function Page() {
	return (
		<div>
			<Card
				title={"Akko Alice"}
				text={"My Keyboard"}
				imgUrl={
					"https://cdn.mos.cms.futurecdn.net/XCVB9qCBvYkPR3y28TbyxC-1200-80.jpg.webp"
				}
				link={"/keyboards/1"}
			/>
		</div>
	);
}
