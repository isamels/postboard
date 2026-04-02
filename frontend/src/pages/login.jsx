import { useState } from "react";
import { useRouter } from "next/router";
import { authorize } from "@/services/accountService";
import { AuthForm } from "@/components/AuthForm";

export default function Page() {
    const router = useRouter();

    const [input, setInput] = useState({ username: "", password: "" })
    const [error, setError] = useState("");

    const onChange = (e) => {
        const { name, value } = e.target;
        setInput((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    const onSubmit = async (e) => {
        e.preventDefault();
        if (input.username !== "" && input.password !== "") {
            try {
                const { token } = await authorize(input);
                if (token) {
                    localStorage.setItem("token", token);

                    router.push("/");
                } else {
                    setError("Invalid username or password");
                }

            } catch (err) {
                setError("Something went wrong");
            }
        } else {
            setError("Username and password are required");
        }
    }

    return (
        <div>
            <h1>Log in</h1>
            <AuthForm onChange={onChange} onSubmit={onSubmit} error={error} />
        </div>
    )
}