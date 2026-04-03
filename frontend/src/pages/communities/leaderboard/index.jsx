import { useEffect, useState } from "react";
import { getTopContributors } from "@/services/communityService";

export default function Page() {
  const [topContributors, setTopContributors] = useState([]);

	useEffect(() => {
		const initPage = async () => {
      const topContributors = await getTopContributors();

      setTopContributors(topContributors);
		};

		initPage();
	}, []);


	return (
		<div>
			<h1>Top Contributors</h1>
      <p>These users have posted at least once in every community. Applaud!</p>
      <ul>
        {topContributors.map((account) => (
          <li>{account.USERNAME}</li>
        ))}
      </ul>
      <a className={"btn btn-outline-warning ms-1 me-2"} href={"/communities"}>
				Back
			</a>
		</div>
	);
}