import { ErrorMessage } from "@/components/ErrorMessage";
import { KeyboardForm } from "@/components/KeyboardForm";
import { createKeyboard } from "@/services/keyboardService";
import { useState } from "react";
import { useRouter } from "next/router";

export default function Page() {
    const router = useRouter();
    const [error, setError] = useState("");
    const [input, setInput] = useState({
        name: "",
        brand: "",
        numKeys: "",
        price: "",
        description: "",
    });

    const onChange = (e) => {
        const { name, value } = e.target;
        setInput((input) => ({
            ...input, 
            [name]: value,
        }));
    };

    const onSubmit = async (e) => {
        if (!input.name || !input.brand || !input.description) {
            setError("Missing value: Name, Brand, and Description are required!");
            return;
        }
        if (input.price === "" || isNaN(input.price)) {
            setError("Invalid value: Price requires a number!");
            return;
        }
        if (input.numKeys === "" || isNaN(input.numKeys)) {
            setError("Invalid value: Number of keys requires a number!");
            return;
        }

        try {
            await createKeyboard({
                ...input,
                numKeys: parseInt(input.numKeys),
                price: parseFloat(input.price)
            });

            router.push("/keyboards");
            alert("Keyboard created!");
        } catch (err) {
            setError("Couldn't create keyboard!");
        }
    };

    return (
        <div>
            <h2 className="ms-1 mb-3">Create Keyboard</h2>
            {error && 
                <ErrorMessage message={error} />
            }

            <KeyboardForm
                onSubmit = {onSubmit}
                onChange = {onChange}
                input = {input}
                type = "create"
            />
        </div>
    );
}