import { useRouter } from "next/router";
import { PostSection } from "@/components/PostSection";
import { useAuth } from "@/pages/AuthProvider";
import { getAccountById } from "@/services/accountService";
import { getCommunityById } from "@/services/communityService";
import { useEffect, useState } from "react";

export default function Page() {
	const router = useRouter();
	const { id } = router.query;

  const { user } = useAuth();
  const [account, setAccount] = useState();
  const [community, setCommunity] = useState();

  useEffect(() => {
      if (!id || !user) {
          return;
      }

      const initPage = async () => {
          const account = await getAccountById(user.id);
          setAccount(account[0]);

          const community = await getCommunityById(id);
          setCommunity(community[0]);
      };

      initPage();
  }, [id, user]);

  if (!user || !account || !community) {
    return;
  }

  return (
      <div>
          Welcome to {community.name}!

          <h3>Community Posts</h3>
          <PostSection communityId={id}/>
      </div>
  );
}
