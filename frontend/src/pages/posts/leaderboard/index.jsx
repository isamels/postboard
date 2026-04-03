import { useEffect, useState } from "react";
import { getTopPosters } from "@/services/postService";

export default function Page() {
  const [topPosters, setTopPosters] = useState([]);

	useEffect(() => {
		const initPage = async () => {
      const topPosters = await getTopPosters();

      setTopPosters(topPosters);
		};

		initPage();
	}, []);


	return (
		<div>
			<h1>Leaderboard</h1>
      <ol>
        {topPosters.map((account) => (
          <li>{account.USERNAME} with {account.POSTCOUNT} posts!</li>
        ))}
      </ol>
      <a className={"btn btn-outline-warning ms-1 m-2"} href={"/posts"}>
				Back
			</a>
		</div>
	);
}
