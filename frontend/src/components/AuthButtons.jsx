import { useAuth } from "@/pages/AuthProvider";
import { useRouter } from "next/router";
import { useEffect } from "react";

export const AuthButtons = () => {
    const router = useRouter();

    const { user, setUser, loading } = useAuth();

    useEffect(() => {
        if (loading || !user) {
            return;
        }
    }, [user]);

    const handleClick = () => {
        localStorage.removeItem("token");
        setUser(null);

        router.push("/");
    };

    return (
        <div>
            {!loading && !user &&
                <>
                    <a className={"btn btn-primary"} href={"/login"}>
                        Login
                    </a>
                    <a className={"btn btn-secondary"} href={"/register"}>
                        Register
                    </a>
                </>}
            {!loading && user &&
                <a className={"btn btn-danger"} onClick={handleClick}>
                    Logout
                </a>
            }
        </div>
    );
};
