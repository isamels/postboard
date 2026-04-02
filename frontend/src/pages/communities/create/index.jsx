import { createCommunity, joinCommunity } from "@/services/communityService";
import { useState } from "react";
import { useAuth } from "@/pages/AuthProvider";
import { useRouter } from "next/router";
import { ErrorMessage } from "@/components/ErrorMessage"

export default function Page() {
  const router = useRouter();
  const { user } = useAuth();

	const [input, setInput] = useState({ name: "", description: "" });
  const [error, setError] = useState("");

	const onSubmit = async (e) => {
		try {
			const response = await createCommunity(input);
      if (!response.success) {
        setError("Name and description are required");
        return;
      }
      await joinCommunity(user.id, response.id);

      router.push("/communities");
		} catch (err) {
			setError("Something went wrong");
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
			<p>Create Communities Here</p>
      {error && <ErrorMessage message={error} />}
			<form>
				<label htmlFor="title">Name</label>
				<input
					type="text"
					name="name"
					id="name"
					value={input.name}
					onChange={onChange}
				/>
        <label htmlFor="description">Description</label>
        <textarea
          name="description"
          id="description"
          value={input.description}
          onChange={onChange}
        />
			</form>
			<a className={"btn btn-primary"} onClick={onSubmit}>
					Create
			</a>
			<a className={"btn btn-secondary"} href={"/communities"}>
					Cancel
			</a>
		</div>
	);
}
