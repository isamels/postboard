import { useState } from "react";
import { useRouter } from "next/router";
import { createAccount } from "@/services/accountService";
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
                const { token } = await createAccount(input);
                localStorage.setItem("token", token);

                alert("Account created!");
                router.push("/");
            } catch (err) {
                setError("Something went wrong");
            }
        } else {
            setError("Username and password are required");
        }
    }

    return (
        <div>
            <h1>Register</h1>
            <AuthForm onChange={onChange} onSubmit={onSubmit} error={error} />
        </div>
    )
}