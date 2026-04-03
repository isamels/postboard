import { PostForm } from "@/components/PostForm";
import { Post } from "@/components/Post";
import { ErrorMessage } from "@/components/ErrorMessage";
import { getAccountById } from "@/services/accountService";
import { getCommunityById, getCommunitiesByAccount } from "@/services/communityService";
import {
	createRepost,
	deleteOriginal,
	deleteRepost,
	getOriginalById,
	getRepostById,
	updateOriginal,
	updateRepost,
} from "@/services/postService";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useAuth } from "@/pages/AuthProvider";

export default function Page() {
	const router = useRouter();
	const { id, repost } = router.query;
	const isRepost = repost === "true";

    const { user } = useAuth();

	const [post, setPost] = useState({});
	const [input, setInput] = useState({});
	const [communities, setCommunities] = useState([]);
	const [showEdit, setShowEdit] = useState(false);
	const [showRepost, setShowRepost] = useState(false);
  const [error, setError] = useState("");

	useEffect(() => {
		if (!id || !user) {
			return;
		}

		const initPage = async () => {
			const communities = await getCommunitiesByAccount(user.id);

			setCommunities(communities);

			let post = {};
			if (!isRepost) {
				const original = await getOriginalById(id);
				post = original[0];
				setInput({
					title: post.title,
					textBody: post.textBody,
					media: post.media,
					communityId: post.communityId,
				});
			} else {
				const repost = await getRepostById(id);
				post = repost[0];

				const original = await getOriginalById(post.originalPostId);

				post = {
					...post,
					textBody: original[0].textBody,
					media: original[0].media,
				};

				setInput({
					title: post.title,
					communityId: post.communityId,
				});
			}

			try {
				const account = await getAccountById(post.accountId);

				post = {
					...post,
					accountName: account[0].username,
				};
			} catch (err) {
				post = {
					...post,
					accountName: "unknown user",
				};
			}

			if (post.communityId) {
				const community = await getCommunityById(post.communityId);

				post = {
					...post,
					communityName: community[0].name,
				};
			}

			setPost(post);
		};

		initPage();
	}, [id, user]);

	const {
		postId,
		timePosted,
		views,
		title,
        accountId,
		accountName,
		communityName,
		textBody,
		media,
		originalPostId,
	} = post;

	const onChange = (e) => {
		const { name, value } = e.target;
		setInput((input) => ({
			...input,
			[name]: value,
		}));
	};

	const onSubmitEdit = async (e) => {
    if (!input.title) {
      setError("Title is required");
      return;
    }

    if (!isRepost && !input.textBody && !input.media) {
      setError("Description or media is required");
      return;
    }

		try {
      if (!isRepost) {
        await updateOriginal(id, input);
        setPost({
          ...post,
          title: input.title,
          textBody: input.textBody,
          media: input.media,
        });
      } else {
        await updateRepost(id, input);
        setPost({
          ...post,
          title: input.title,
        });
      }

      setShowEdit(false);
      alert("Post updated!");
      setError("");
		} catch (err) {
			setError("Couldn't update post");
		}
	};

  const onSubmitRepost = async (e) => {
    if (!input.title) {
      setError("Title is required");
      return;
    }

		try {
      await createRepost({
        title: input.title,
        accountId: user.id,
        communityId: input.communityId,
        originalPostId: id,
      });

			setShowRepost(false);
      alert("Repost created!");
      router.push("/posts");
		} catch (err) {
			setError("Couldn't create repost");
		}
	};

	const onDelete = async (e) => {
		try {
      alert("Post deleted!");
			if (!isRepost) {
				await deleteOriginal(id);
			} else {
				await deleteRepost(id);
			}
		} catch (err) {
			setError("Couldn't delete post");
		}
	};

	return (
		<div>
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
			{!isRepost && (
				<a
					className={"btn btn-primary ms-1 mb-2 me-1"}
					onClick={() => {
						setShowRepost(!showRepost);
						setShowEdit(false);
					}}
				>
					Repost
				</a>
			)}
            {user && user.id == accountId && <>
                <a
                    className={"btn btn-secondary ms-1 me-2 mb-2"}
                    onClick={() => {
                        setShowEdit(!showEdit);
                        setShowRepost(false);
                    }}
                >
                    Edit post
                </a>
                <a className={"btn btn-danger mb-2"} href={"/posts"} onClick={onDelete}>
                    Delete post
                </a>
            </>}
			{showEdit && (
				<PostForm
					onSubmit={onSubmitEdit}
					onChange={onChange}
					input={input}
					isRepost={isRepost}
					type="edit"
				/>
			)}
			{showRepost && (
				<PostForm
					onSubmit={onSubmitRepost}
					onChange={onChange}
					input={input}
					communities={communities}
					type="repost"
				/>
			)}
      {error && 
        <ErrorMessage message={error} />
      }
		</div>
	);
}
