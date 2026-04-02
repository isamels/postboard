import { PostSection } from "@/components/PostSection";
import { useEffect, useState } from "react";
import { getOriginals, getReposts } from "@/services/postService"

export default function Page() {
  const [originals, setOriginals] = useState(null);
  const [reposts, setReposts] = useState(null);

  useEffect(() => {
    const initPage = async () => {
        const originals = await getOriginals();
        const reposts = await getReposts();

        setOriginals(originals);
        setReposts(reposts);
    };

		initPage();
    
  }, []);
  
  if (originals === null || reposts === null) {
    return;
  }

	return (
		<div>
			<h3 className="ms-1 mb-3 mt-1">Posts</h3>
			<a className={"btn btn-primary"} href={"/posts/create"}>
				Create Post
			</a>
      <a className={"btn btn-outline-light"} href={"/posts/leaderboard"}>
				Leaderboard
			</a>
			<PostSection originals={originals} reposts={reposts}/>
		</div>
	);
}
