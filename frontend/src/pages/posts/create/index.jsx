import { useEffect, useState } from "react";
import { Form } from "@/components/Form";
import { createOriginal } from "@/services/postService";
import { getCommunities } from "@/services/communityService";

export default function Page() {
  const [input, setInput] = useState({title: "", accountId: 11111111, communityId: "", textBody: "", media: ""});
  const [communities, setCommunities] = useState([]);

  useEffect(() => {
		const initPage = async () => {
			const communities = await getCommunities();

			setCommunities(communities);
		};

		initPage();
	}, []);

  const onSubmit = async (e) => {
    if (!input.communityId) {
      return;
    }

    try {
      await createOriginal(input);
  
      setInput({title: "", accountId: 11111111, communityId: "", textBody: "", media: ""});
    } catch (err) {
      console.log("something went wrong");
    }
  }

  const onChange = (e) => {
    const { name, value } = e.target;
    setInput((input) => ({
      ...input,
      [name]: value
    }));
  };

  return (
    <div>
      <p>Create Posts Here</p>
      <Form
        onSubmit={onSubmit}
        onChange={onChange}
        input={input}
        communities={communities}
        type="create"
      />
    </div>
  );
}

