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
			/>
		);
	});

	return (
		<div>
			<h5>Communities</h5>
      <a className={"btn btn-primary"} href={"/communities/create"}>
				Create Community
			</a>
      <a className={"btn btn-outline-light"} href={"/communities/leaderboard"}>
				Discover Top Contributors
			</a>
			<div className={"d-flex flex-wrap gap-1 mb-3"}>{communityCards}</div>
		</div>
	);
}
