import { MarketplaceForm } from "@/components/MarketplaceForm";
import { ErrorMessage } from "@/components/ErrorMessage";
import { getKeyboards } from "@/services/keyboardService";
import { createMarketplaceItem } from "@/services/marketplaceItemsService";
import { useEffect, useState } from "react";
import { useAuth } from "@/pages/AuthProvider";
import { useRouter } from "next/router";

export default function Page() {
  const router = useRouter();
  const { user } = useAuth();

	const [input, setInput] = useState({
		title: "",
		description: "",
		isSelling: false,
		price: null,
		keyboardId: null,
	});
  
  const [keyboards, setKeyboards] = useState([]);
  const [error, setError] = useState("");

	useEffect(() => {
    if (!user) {
        return;
    }

		const initPage = async () => {
			const keyboards = await getKeyboards();

			setKeyboards(keyboards);
		};

		initPage();
	}, [user]);

	const onSubmit = async (e) => {
    if (!input.title || !input.description || !input.price || !input.keyboardId) {
      setError("All fields are required");
      return;
    }

		try {
			await createMarketplaceItem({ ...input, accountId: user.id });

      alert("Listing created!");
      router.push("/marketplace");
		} catch (err) {
			setError("Couldn't create listing");
		}
	};

	const onChange = (e) => {
		const { name, value } = e.target;
		setInput((input) => ({
			...input,
			[name]: name === "isSelling" ? value === "true" : value,
		}));
	};

	return (
		<div>
			<h2 className="ms-1 mb-3">Create Listing</h2>
      {keyboards &&
        <MarketplaceForm
          onSubmit={onSubmit}
          onChange={onChange}
          input={input}
          keyboards={keyboards}
        />
      }
      {error && 
        <ErrorMessage message={error} />
      }
		</div>
	);
}
