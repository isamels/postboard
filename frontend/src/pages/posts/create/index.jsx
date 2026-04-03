import { PostForm } from "@/components/PostForm";
import { ErrorMessage } from "@/components/ErrorMessage";
import { getCommunitiesByAccount } from "@/services/communityService";
import { createOriginal } from "@/services/postService";
import { useEffect, useState } from "react";
import { useAuth } from "@/pages/AuthProvider";
import { useRouter } from "next/router";

export default function Page() {
  const router = useRouter();
  const { user } = useAuth();

	const [input, setInput] = useState({
		title: "",
		accountId: null,
		communityId: null,
		textBody: "",
		media: "",
	});
	const [communities, setCommunities] = useState();
  const [error, setError] = useState("");

	useEffect(() => {
        if (!user) {
            return;
        }

		const initPage = async () => {
			const communities = await getCommunitiesByAccount(user.id);

			setCommunities(communities);
		};

		initPage();
	}, [user]);

	const onSubmit = async (e) => {
    if (!input.title) {
      setError("Title is required");
      return;
    }

    if (!input.textBody && !input.media) {
      setError("Description or media is required");
      return;
    }

		try {
			await createOriginal({
                ...input,
                accountId: user.id
            });

			setInput({
				title: "",
				accountId: 0,
				communityId: null,
				textBody: "",
				media: "",
			});

      router.push("/posts");
		} catch (err) {
			setError("Couldn't create post");
		}
	};

	const onChange = (e) => {
		const { name, value } = e.target;
		setInput((input) => ({
			...input,
			[name]: value,
		}));
	};

	return (
		<div>
			<p>Create Posts Here</p>
      {communities &&
        <PostForm
          onSubmit={onSubmit}
          onChange={onChange}
          input={input}
          communities={communities}
          type="create"
        />
      }
      {error && 
        <ErrorMessage message={error} />
      }
		</div>
	);
}
