import { Post } from "@/components/Post";
import { getOriginals, getReposts, getOriginalById } from "@/services/postService";
import { getAccountById } from "@/services/accountService";
import { getCommunityById } from "@/services/communityService";
import { useEffect, useState } from "react";

export default function Page() {
  const [posts, setPosts] = useState([]);

	useEffect(() => {
		const initPage = async () => {
			const originals = await getOriginals();
			const reposts = await getReposts();

      const repostsInfo = await Promise.all(
        reposts.map(async (repost) => {
          try {
            const original = await getOriginalById(repost.originalPostId);
            
            return {
              ...repost,
              textBody: original[0].textBody,
              media: original[0].media
            };
          } catch (err) {
            return repost;
          }
        })
      );

      let allPosts = repostsInfo.concat(originals);

      allPosts = await Promise.all(
        allPosts.map(async (post) => {
          try {
            const account = await getAccountById(post.accountId);

            if (post.communityId) {
              const community = await getCommunityById(post.communityId);
              
              return {
                ...post,
                accountName: account[0].username,
                communityName: community[0].name
              };
            }

            return {
              ...post,
              accountName: account[0].username
            };
          } catch (err) {
            return {
              ...post,
              accountName: "unknown user"
            };
          }
        })
      );

      setPosts(allPosts);
		};

		initPage();
	}, []);

	const postCards = posts.map((p) => {
		const { postId, timePosted, views, title, accountName, communityName, textBody, media, originalPostId } = p;

		return (
			<Post
				postId={postId}
				timePosted={timePosted}
        views={views}
				title={title}
        account={accountName}
        community={communityName}
				text={textBody}
				media={media}
        originalPostId={originalPostId}
			/>
		);
	});

	return (
		<div>
			<h5>Posts</h5>
      <a className={"btn btn-primary"} href={"/posts/create"}>
				Create Post
			</a>
			<div className={"d-flex flex-wrap gap-1 mb-3"}>{postCards}</div>
		</div>
	);
}
