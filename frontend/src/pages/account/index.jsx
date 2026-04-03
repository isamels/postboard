import { PostSection } from "@/components/PostSection";
import { useAuth } from "@/pages/AuthProvider";
import { getAccountById } from "@/services/accountService";
import { useEffect, useState } from "react";
import { selectOriginals, selectReposts } from "@/services/postService"

export default function Page() {
    const { user } = useAuth();
    const [account, setAccount] = useState();
    const [originals, setOriginals] = useState(null);
    const [reposts, setReposts] = useState(null);

    useEffect(() => {
        if (!user) {
            return;
        }

        const initPage = async () => {
            const account = await getAccountById(user.id);
            setAccount(account[0]);

            const originals = await selectOriginals({ logic: null, column: "accountId", value: user.id });
            const reposts = await selectReposts({ logic: null, column: "accountId", value: user.id });

            setOriginals(originals);
            setReposts(reposts);
        };

        initPage();
    }, [user]);

    if (!user || !account || originals === null || reposts === null) {
      return;
    }

    return (
        <div>
            <h1>{account.username}'s Profile</h1>

            <h3 className="ms-1 mb-3">Your Posts</h3>
            <PostSection originals={originals} reposts={reposts} accountId={user.id}/>
        </div>
    );
}