import { KeyboardForm } from "@/components/KeyboardForm";
import { Keyboard } from "@/components/Keyboard";
import { deleteKeyboard, getKeyboardById, updateKeyboard } from "@/services/keyboardService";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function Page() {
	const router = useRouter();
	const { id } = router.query;

    const [keyboard, setKeyboard] = useState({});
    const [input, setInput] = useState({});
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        const initPage = async () => {
            try {
                const item = await getKeyboardById(id);
                const keyboard = item[0];
                setInput({
                    name: keyboard.name,
                    brand: keyboard.brand,
                    price: keyboard.price,
                    numKeys: keyboard.numKeys,
                    description: keyboard.description,
                });

                setKeyboard(keyboard);
            } catch (err) {
                console.log("failed to load data: ", err.message);
            }
        };

        initPage();
    }, [id]);

    const {
		keyboardId,
		name,
		brand,
		numKeys,
        price,
		description,
	} = keyboard;

    const onChange = (e) => {
		const { name, value } = e.target;
		setInput((input) => ({
			...input,
			[name]: value,
		}));
	};

    const onSubmit = async (e) => {
        try {
            if (isEditing) {
                await updateKeyboard(id, input);
                setKeyboard({
                    ...keyboard,
                    name: input.name,
                    brand: input.brand,
                    price: input.price,
                    numKeys: input.numKeys,
                    description: input.description,
                });

                setIsEditing(false);
                alert("Keyboard updated!");
            }
            
        } catch (err) {
            // <ErrorMessage message={err}></>
            console.log("something went wrong: ", err.message);
        }
    };

    const onDelete = async (e) => {
        try {
          alert("Keyboard deleted!");
            await deleteKeyboard(id);
        } catch (err) {
            // <ErrorMessage message={err}></>
            console.log("something went wrong: ", err.message);
        }
    }

	return (
		<div>
            <Keyboard
                keyboardId={keyboardId}
                name={name}
                brand={brand}
                numKeys={numKeys}
                price={price}
	            description={description}
			/>
            <button 
                className="btn btn-secondary ms-1 me-2" 
                onClick={() => setIsEditing(!isEditing)}
            >
                    {isEditing ? "Cancel" : "Edit Keyboard"}
            </button>
            <a
                className={"btn btn-danger"}
                href={"/keyboards"}
                onClick={onDelete}
            >
                Delete keyboard
            </a>
        
        {isEditing && (
            <KeyboardForm
                onSubmit={onSubmit}
                onChange={onChange}
                input={input}
                type="edit"  
            />
            // <p> editing</p>
        )}

		</div>
	);
}
