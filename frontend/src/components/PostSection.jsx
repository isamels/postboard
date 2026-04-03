import { Post } from "@/components/Post";
import { getAccountById } from "@/services/accountService";
import { getCommunityById } from "@/services/communityService";
import { getOriginalById } from "@/services/postService";
import { useEffect, useState } from "react";

export const PostSection = ({ originals, reposts, accountId, communityId }) => {
	const [posts, setPosts] = useState([]);

  useEffect(() => {

		const initPage = async () => {

			const repostsInfo = await Promise.all(
				reposts.map(async (repost) => {
					try {
						const original = await getOriginalById(repost.originalPostId);

						return {
							...repost,
							textBody: original[0].textBody,
							media: original[0].media,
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
            if (!accountId) {
              const account = await getAccountById(post.accountId);

              post = {
                ...post,
                accountName: account[0].username,
              };
            }

						if (!communityId && post.communityId) {
							const community = await getCommunityById(post.communityId);

							post = {
								...post,
								communityName: community[0].name,
							};
						}

            return post;
					} catch (err) {
						return post;
					}
				})
			);

      allPosts = allPosts.sort((a, b) => new Date(b.timePosted) - new Date(a.timePosted));

			setPosts(allPosts);
		};

		initPage();
	}, []);

const postCards = posts.map((p) => {
  const {
    postId,
    timePosted,
    views,
    title,
    accountName,
    communityName,
    textBody,
    media,
    originalPostId,
  } = p;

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
      <div className={"d-flex flex-wrap gap-1 mt-2 mb-3"}>{postCards}</div>
    </div>
  );
}
