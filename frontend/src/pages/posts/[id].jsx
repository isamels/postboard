import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Post } from "@/components/Post";
import { Form } from "@/components/Form";
import { getOriginalById, getRepostById, createRepost, updateOriginal, updateRepost, deleteOriginal, deleteRepost } from "@/services/postService";
import { getAccountById } from "@/services/accountService";
import { getCommunities, getCommunityById } from "@/services/communityService";

export default function Page() {
	const router = useRouter();
	const { id, repost } = router.query;
  const isRepost = repost === "true";

  const [post, setPost] = useState({});
  const [input, setInput] = useState({});
  const [communities, setCommunities] = useState([]);
  const [showEdit, setShowEdit] = useState(false);
  const [showRepost, setShowRepost] = useState(false);

  useEffect(() => {
    if (!id) {
      return;
    }
    
		const initPage = async () => {
			const communities = await getCommunities();

			setCommunities(communities);

      let post = {};
      if (!isRepost) {
        const original = await getOriginalById(id);
        post = original[0];
        setInput({
          title: post.title,
          textBody: post.textBody,
          media: post.media,
          communityId: post.communityId
        });
      } else {
        console.log("is a repost, getting repost...");
        const repost = await getRepostById(id);
        post = repost[0];

        const original = await getOriginalById(post.originalPostId);

        post = {
          ...post,
          textBody: original[0].textBody,
          media: original[0].media
        };

        setInput({
          title: post.title,
          communityId: post.communityId
        });
      }

      try {
        const account = await getAccountById(post.accountId);

        post = {
          ...post,
          accountName: account[0].username
        };
      } catch (err) {
        post = {
          ...post,
          accountName: "unknown user"
        };
      }
      
      if (post.communityId) {
        const community = await getCommunityById(post.communityId);
        
        post = {
          ...post,
          communityName: community[0].name
        };
      }

      setPost(post);
    }

		initPage();
	}, [id]);

  const { postId, timePosted, views, title, accountName, communityName, textBody, media, originalPostId } = post;

  const onChange = (e) => {
    const { name, value } = e.target;
    setInput((input) => ({
      ...input,
      [name]: value
    }));
  };

  const onSubmit = async (e) => {
    try {
      if (showEdit) {
        if (!isRepost) {
          await updateOriginal(id, input);
          setPost({
            ...post,
            title: input.title,
            textBody: input.textBody,
            media: input.media
          });
        } else {
          await updateRepost(id, input);
          setPost({
            ...post,
            title: input.title
          });
        }
  
        setShowEdit(false);
      } else if (showRepost) {
        await createRepost({title: input.title, accountId: 11111111, communityId: input.communityId, originalPostId: id});
  
        setShowRepost(false);
      }
    } catch (err) {
      console.log("something went wrong");
    }
  }

  const onDelete = async (e) => {
    try {
      if (!isRepost) {
        await deleteOriginal(id, input);
      } else {
        await deleteRepost(id, input);
      }
    } catch (err) {
      console.log("something went wrong");
    }
  }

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
      {!isRepost &&
        <a className={"btn btn-primary"} onClick={() => {
          setShowRepost(!showRepost);
          setShowEdit(false);
        }}>
          Repost
        </a>
      }
      <a className={"btn btn-secondary"} onClick={() => {
        setShowEdit(!showEdit);
        setShowRepost(false);
      }}>
				Edit post
			</a>
      <a className={"btn btn-danger"} href={"/posts"} onClick={onDelete}>
				Delete post
			</a>
      {showEdit &&
        <Form
          onSubmit={onSubmit}
          onChange={onChange}
          input={input}
          isRepost={isRepost}
          type="edit"
        />
      }
      {showRepost &&
        <Form
          onSubmit={onSubmit}
          onChange={onChange}
          input={input}
          communities={communities}
          type="repost"
        />
      }
		</div>
	);
}
