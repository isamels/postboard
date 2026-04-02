import { PostForm } from "@/components/PostForm";
import { getCommunitiesByAccount } from "@/services/communityService";
import { createOriginal } from "@/services/postService";
import { useEffect, useState } from "react";
import { useAuth } from "@/pages/AuthProvider";

export default function Page() {
    const { user, setUser } = useAuth();

	const [input, setInput] = useState({
		title: "",
		accountId: 0,
		communityId: null,
		textBody: "",
		media: "",
	});
	const [communities, setCommunities] = useState();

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
		} catch (err) {
			console.log("something went wrong");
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
		</div>
	);
}
