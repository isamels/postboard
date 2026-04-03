import { Card } from "@/components/Card";
import { getActiveCommunities, getCommunities } from "@/services/communityService";
import { useEffect, useState } from "react";

export default function Page() {
	const [communities, setCommunities] = useState([]);
  const [showActive, setShowActive] = useState(false);

	useEffect(() => {
		const initPage = async () => {
			const communities = await getCommunities();

			setCommunities(communities);
		};

		initPage();
	}, []);

	const communityCards = communities.map((c) => {
		const { communityId, name, description, timeCreated } = c;

    const daysAgo = Math.floor(
      (new Date() - new Date(timeCreated)) / (1000 * 60 * 60 * 24)
    );

		return (
			<Card
				key={communityId}
				link={`/communities/${communityId}`}
				title={name}
				text={description}
        daysAgo={daysAgo}
			/>
		);
	});

  const viewActive = async () => {
    const communities = await getActiveCommunities();

    setCommunities(communities);
    setShowActive(true);
	};

  const viewAll = async () => {
    const communities = await getCommunities();

    setCommunities(communities);
    setShowActive(false);
	};

	return (
		<div>
			<h5>Communities</h5>
      <a className={"btn btn-primary"} href={"/communities/create"}>
				Create Community
			</a>
      {!showActive &&
        <a className={"btn btn-outline-warning"} onClick={viewActive}>
          Active Communities Only
        </a>
      }
      {showActive &&
        <a className={"btn btn-outline-warning"} onClick={viewAll}>
          All Communities
        </a>
      }
      <a className={"btn btn-outline-light"} href={"/communities/leaderboard"}>
				Discover Top Contributors
			</a>
			<div className={"d-flex flex-wrap gap-1 mb-3"}>{communityCards}</div>
		</div>
	);
}
