import { useRouter } from "next/router";
import { PostSection } from "@/components/PostSection";
import { ErrorMessage } from "@/components/ErrorMessage"
import { useAuth } from "@/pages/AuthProvider";
import { getAccountById } from "@/services/accountService";
import {
  getCommunityById,
  joinCommunity,
  leaveCommunity,
  checkJoined,
  getParticipants,
  updateCommunity,
  deleteCommunity
} from "@/services/communityService";
import { useEffect, useState } from "react";

export default function Page() {
	const router = useRouter();
	const { id } = router.query;

  const { user } = useAuth();
  const [account, setAccount] = useState({});
  const [community, setCommunity] = useState({});
  const [members, setMembers] = useState([{username: "aaaa"}]);
  const [joined, setJoined] = useState(false);
	const [input, setInput] = useState({ name: "", description: "" });
  const [error, setError] = useState("");
	const [showForm, setShowForm] = useState(false);

  useEffect(() => {
      if (!id || !user) {
          return;
      }

      const initPage = async () => {
          const account = await getAccountById(user.id);
          setAccount(account[0]);

          const community = await getCommunityById(id);
          setCommunity(community[0]);
          setInput({ name: community[0].name, description: community[0].description });

          const members = await getParticipants(id);
          setMembers(members);
          
          const joined = await checkJoined(user.id, id);
          setJoined(joined);
      };

      initPage();
  }, [id, user, joined]);

  if (!user || !account || !community) {
    return;
  }

  const onJoin = async () => {
    try {
      await joinCommunity(user.id, id);
  
      setJoined(true);
    } catch (err) {
      setError("Could not join");
    }
  };

  const onLeave = async () => {
    try {
      await leaveCommunity(user.id, id);
  
      setJoined(false);
    } catch (err) {
      setError("Could not leave");
    }
  };

	const onChange = (e) => {
		const { name, value } = e.target;
		setInput((input) => ({
			...input,
			[name]: value,
		}));
	};

  const onUpdate = async () => {
		try {
			const response = await updateCommunity(id, input);
      if (!response.success) {
        setError("Name and description are required");
        return;
      }

      setCommunity({ name: input.name, description: input.description });

      setShowForm(false);
      setError("");
		} catch (err) {
			setError("Could not update");
		}
	};

  const onDelete = async () => {
		try {
			await deleteCommunity(id);
		} catch (err) {
			setError("Could not delete");
		}
	};

  return (
      <div>
          <h1>{community.name}</h1>
          <h4>{community.description}</h4>
          
          {error && <ErrorMessage message={error} />}

          {!joined &&
          <a className={"btn btn-primary"} onClick={onJoin}>Join {community.name}!</a>}

          {joined &&
          <>
            <a className={"btn btn-secondary"} onClick={() => { setShowForm(!showForm); }}>
              Edit details
            </a>
            <a className={"btn btn-outline-light"} onClick={onLeave}>Leave {community.name} :(</a>
            <a className={"btn btn-danger"} onClick={onDelete} href={"/communities"}>Delete forever (nooo)</a>

            {showForm &&
            <>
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
              <a className={"btn btn-success"} onClick={onUpdate}>
                  Update
              </a>
            </>
            }

            <h3>Community Posts</h3>
            <PostSection communityId={id}/>

            <h3>Community Members</h3>
            <ul>
              {members.map((account) => (
                <li>{account.username}</li>
              ))}
            </ul>
          </>
          }
      </div>
  );
}
