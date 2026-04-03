import { getMarketplaceItemById, updateMarketplaceItem, deleteMarketplaceItem } from "@/services/marketplaceItemsService";
import { getAccountById } from "@/services/accountService";
import { getKeyboardById } from "@/services/keyboardService";
import { Card } from "@/components/Card";
import { MarketplaceForm } from "@/components/MarketplaceForm";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useAuth } from "@/pages/AuthProvider";

export default function Page() {
	const router = useRouter();
	const { id } = router.query;

  const { user } = useAuth();

  const [listing, setListing] = useState({});
  const [input, setInput] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("")

  useEffect(() => {
    if (!id || !user) {
      return;
    }

    const initPage = async () => {
      const listing = await getMarketplaceItemById(id);
      let item = listing[0];

      if (!item) {
        setError("Listing not found");
        return;
      }

      setInput({
        title: item.title,
        description: item.description,
        isSelling: item.isSelling,
        price: item.price
      })

      try {
        const account = await getAccountById(item.accountId);

        item = {
          ...item,
          accountName: account[0].username
        }
      } catch (err) {
        setError("Couldn't find user");
      }

      const keyboard = await getKeyboardById(item.keyboardId);

      item = { ...item, keyboardName: keyboard[0].name };

      setListing(item);
    };

    initPage();
  }, [id, user]);

	const onChange = (e) => {
		const { name, value } = e.target;
		setInput((input) => ({
			...input,
			[name]: name === "isSelling" ? value === "true" : value,
		}));
	};

  const onSubmit = async (e) => {
    if (!input.title || !input.description || !input.price ) {
      setError("All fields are required");
      return;
    }

    try {
      await updateMarketplaceItem({ ...input, accountId: user.id });

      setListing({
        ...listing,
        title: input.title,
        description: input.description,
        isSelling: input.isSelling,
        price: input.price
      });

      setShowForm(false);
      alert("Listing udpated!");
      setError("");
    } catch (err) {
      setError("Couldn't update listing");
    }
  };

  const onDelete = async (e) => {
    try {
      alert("Listing deleted!");
      await deleteMarketplaceItem(id);
    } catch (err) {
      setError("Couldn't delete listing");
    }
  };

  const { itemId, title, description, isSelling, timeListed, price, accountId, keyboardName } = listing;

  const subtitle = `${isSelling ? "Selling" : "Buying"} ${keyboardName} for $${price}`;
  
  return (
    <div>
      <Card
        key={itemId}
        link={`/marketplace/${itemId}`}
        title={title}
        subtitle={subtitle}
        text={description}
        timeStamp={timeListed}
      />
      {user && user.id == accountId && <>
          <a
              className={"btn btn-secondary ms-1 me-2 mb-2"}
              onClick={() => {
                  setShowForm(!showForm);
              }}
          >
              Edit listing
          </a>
          <a className={"btn btn-danger mb-2"} href={"/marketplace"} onClick={onDelete}>
              Delete listing
          </a>
      </>}
      {showForm &&
        <MarketplaceForm
          onSubmit={onSubmit}
          onChange={onChange}
          input={input}
        />
      }
      {error && 
        <ErrorMessage message={error} />
      }
    </div>
  );
}
