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

		return (
			<Card
				key={communityId}
				link={`/communities/${communityId}`}
				title={name}
				text={description}
        timeStamp={timeCreated}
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
      <img 
        src="https://mech.land/cdn/shop/products/tran-kb-1610-2.jpg" 
        className="img-fluid mb-3" 
        alt="Keyboard Cover" 
        style={{ width: '100%', maxHeight: '250px', objectFit: 'cover' }}
      />
			<h3 className="ms-1 mb-3">Communities</h3>
      <a className={"btn btn-primary ms-1 me-2"} href={"/communities/create"}>
				Create Community
			</a>
      <a className={"btn btn-outline-warning me-2"} href={"/communities/leaderboard"}>
				Leaderboard | Top Contributors
			</a>
      {!showActive &&
        <a className={"btn btn-outline-light me-2"} onClick={viewActive}>
          Active Communities Only
        </a>
      }
      {showActive &&
        <a className={"btn btn-outline-light me-2"} onClick={viewAll}>
          All Communities
        </a>
      }
			<div className={"d-flex flex-wrap gap-1 mt-2 mb-3"}>{communityCards}</div>
		</div>
	);
}
