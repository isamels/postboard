import { useAuth } from "@/pages/AuthProvider";
import { getAccountById } from "@/services/accountService";
import { useEffect, useState } from "react";

export default function Page() {
    const { user } = useAuth();
    const [account, setAccount] = useState({});

    useEffect(() => {
        if (!user) {
            return;
        }

        const initPage = async () => {
            try {
                const account = await getAccountById(user.id);

                setAccount(account[0]);
            } catch (err) {
                console.log("something went wrong");
            }
        };

        initPage();
    }, [user]);

    return (
        <div>
            Hi {account.username}!
        </div>
    );
}