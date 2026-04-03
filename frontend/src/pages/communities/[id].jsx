import { useRouter } from "next/router";
import { PostSection } from "@/components/PostSection";
import { CommunityForm } from "@/components/CommunityForm"
import { ErrorMessage } from "@/components/ErrorMessage"
import { useAuth } from "@/pages/AuthProvider";
import { getAccountById } from "@/services/accountService";
import { selectOriginals, selectReposts } from "@/services/postService"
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
  const [originals, setOriginals] = useState(null);
  const [reposts, setReposts] = useState(null);
  const [members, setMembers] = useState([]);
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

          const originals = await selectOriginals({ logic: null, column: "communityId", value: id });
          const reposts = await selectReposts({ logic: null, column: "communityId", value: id });
          setOriginals(originals);
          setReposts(reposts);

          const members = await getParticipants(id);
          setMembers(members);
          
          const joined = await checkJoined(user.id, id);
          setJoined(joined);
      };

      initPage();
  }, [id, user, joined]);

  if (!user || !account || !community || originals === null || reposts === null) {
    return;
  }

  const onJoin = async () => {
    try {
      await joinCommunity(user.id, id);
  
      setJoined(true);
      alert("Community joined!");
    } catch (err) {
      setError("Could not join");
    }
  };

  const onLeave = async () => {
    try {
      await leaveCommunity(user.id, id);
  
      setJoined(false);
      alert("Community left");
    } catch (err) {
      setError("Could not leave");
    }
  };

  const onUpdate = async () => {
    if (input.name == "" || input.description == "") {
      setError("Name and description are required");
      return;
    }

		try {
			const response = await updateCommunity(id, input);
      if (!response.success) {
        setError("Could not update");
        return;
      }

      setCommunity({ name: input.name, description: input.description });

      setShowForm(false);
      setError("");
      alert("Community updated!");
		} catch (err) {
			setError("Could not update");
		}
	};

  const onDelete = async () => {
		try {
      alert("Community deleted!");
			await deleteCommunity(id);
		} catch (err) {
			setError("Could not delete");
		}
	};

  return (
      <div>
          <h2 className="ms-1 mb-3">{community.name}</h2>
          <h4>About us: {community.description}</h4>

          {!joined &&
          <a className={"btn btn-primary ms-1 me-2"} onClick={onJoin}>Join {community.name}!</a>}

          {joined &&
          <>
            <a className={"btn btn-secondary me-2"} onClick={() => { setShowForm(!showForm); }}>
              Edit details
            </a>
            <a className={"btn btn-outline-light me-2"} onClick={onLeave}>Leave {community.name} :(</a>
            <a className={"btn btn-danger me-2"} onClick={onDelete} href={"/communities"}>Delete forever (nooo)</a>

            {showForm &&
            <>
              <CommunityForm input={input} setInput={setInput} />
              <a className={"btn btn-success ms-1 me-2"} onClick={onUpdate}>
                  Update
              </a>
            </>
            }
          
            {error && <ErrorMessage message={error} />}

            <h3>Community Posts</h3>
            <PostSection originals={originals} reposts={reposts} communityId={id}/>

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
