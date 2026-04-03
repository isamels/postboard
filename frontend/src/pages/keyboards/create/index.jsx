import { KeyboardForm } from "@/components/KeyboardForm";
import { createKeyboard } from "@/services/keyboardService";
import { useState } from "react";

export default function Page() {
    const [input, setInput] = useState({
        name: "",
        brand: "",
        numKeys: 0,
        price: 0,
        decsription: "",
    });

    const onSubmit = async (e) => {
        try {
            await createKeyboard({
                ...input,
            });

            setInput({
                name: "",
                brand: "",
                numKeys: 0,
                price: 0,
                decsription: "",
            });
            alert("Keyboard created!");
        } catch (err) {
            console.log("something went wrong");
        }
    };

    const onChange = (e) => {
        const { name, value } = e.target;
        setInput((input) => ({
            ...input, 
            [name]: value,
        }));
    };

    return (
        <div>
            <h2 className="ms-1 mb-3">Create Keyboard</h2>
            <KeyboardForm
                onSubmit = {onSubmit}
                onChange = {onChange}
                input = {input}
                type = "create"
            />
        </div>
    );
}