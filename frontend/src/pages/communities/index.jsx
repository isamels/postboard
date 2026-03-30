import { Card } from "@/components/Card";
import { getCommunities } from "@/services/communityService";
import { useEffect, useState } from "react";

export default function Page() {
	const [communities, setCommunities] = useState([]);

	useEffect(() => {
		const initPage = async () => {
			const communities = await getCommunities();

			setCommunities(communities);
		};

		initPage();
	}, []);

	const communityCards = communities.map((c) => {
		const { communityId, name, description, timeCreated } = c;

		return (
			<Card
				key={communityId}
				link={`/communities/${communityId}`}
				title={name}
				text={description}
				imgUrl={
					"https://i.abcnewsfe.com/a/57c27aee-98be-4c56-a1e3-7a48021e3cf6/mechanical-keyboard-05-abc-jt-230217_1676675048593_hpEmbed_16x9.jpg?w=1500"
				}
			/>
		);
	});

	return (
		<div>
			<h5>Communities</h5>
			<div className={"d-flex flex-wrap gap-1 mb-3"}>{communityCards}</div>
		</div>
	);
}
