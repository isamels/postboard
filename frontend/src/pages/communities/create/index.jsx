import { createCommunity, joinCommunity } from "@/services/communityService";
import { useState } from "react";
import { useAuth } from "@/pages/AuthProvider";
import { useRouter } from "next/router";
import { ErrorMessage } from "@/components/ErrorMessage"
import { CommunityForm } from "@/components/CommunityForm"

export default function Page() {
  const router = useRouter();
  const { user } = useAuth();

	const [input, setInput] = useState({ name: "", description: "" });
  const [error, setError] = useState("");

	const onSubmit = async (e) => {
    if (input.name == "" || input.description == "") {
      setError("Name and description are required");
      return;
    }

		try {
			const response = await createCommunity(input);
      if (!response.success) {
        setError("Couldn't create community");
        return;
      }
      await joinCommunity(user.id, response.id);

      alert("Community created!");
      router.push("/communities");
		} catch (err) {
			setError("Couldn't create community");
		}
	};

	return (
		<div>
			<h2 className="ms-1 mb-3">Create Community</h2>
      {error && <ErrorMessage message={error} />}
			<CommunityForm input={input} setInput={setInput}/>
			<a className={"btn btn-success ms-1 me-2"} onClick={onSubmit}>
					Create
			</a>
			<a className={"btn btn-outline-danger me-2"} href={"/communities"}>
					Cancel
			</a>
		</div>
	);
}
