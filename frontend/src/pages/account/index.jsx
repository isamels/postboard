import { PostSection } from "@/components/PostSection";
import { useAuth } from "@/pages/AuthProvider";
import { getAccountById } from "@/services/accountService";
import { useEffect, useState } from "react";

export default function Page() {
    const { user } = useAuth();
    const [account, setAccount] = useState();

    useEffect(() => {
        if (!user) {
            return;
        }

        const initPage = async () => {
            const account = await getAccountById(user.id);
            setAccount(account[0]);
        };

        initPage();
    }, [user]);

    if (!user || !account) {
      return;
    }

    return (
        <div>
            Hi {account.username}!

            <h3>Your Posts</h3>
            <PostSection accountId={user.id}/>
        </div>
    );
}