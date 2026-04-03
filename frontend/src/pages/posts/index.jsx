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
      <img 
        src="https://mech.land/cdn/shop/files/kb-ginkgo.jpg" 
        className="img-fluid mb-3" 
        alt="Keyboard Cover" 
        style={{ width: '100%', maxHeight: '250px', objectFit: 'cover' }}
      />
			<h3 className="ms-1 mb-3">Posts</h3>
			<a className={"btn btn-primary ms-1 me-2"} href={"/posts/create"}>
				Create Post
			</a>
      <a className={"btn btn-outline-warning me-2"} href={"/posts/leaderboard"}>
				Leaderboard | Top Posters
			</a>
			<PostSection originals={originals} reposts={reposts}/>
		</div>
	);
}
