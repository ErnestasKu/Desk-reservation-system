import { useState } from "react";
import UserService from "../services/UserService";

type UserLoginProps = {
    onLogin: (user: any) => void;
};

function UserLogin({ onLogin }: UserLoginProps) {
    const [name, setName] = useState("");
    const [surname, setSurname] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            let user = await UserService.checkIfUsernameExists(name, surname);
            if (!user)
                user = await UserService.registerUser(name, surname);

            UserService.saveUser(user);
            onLogin(user);
        } catch (error) {
            console.error("Registration failed:", error);
            alert("Registration failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="p-4 w-md grid gap-4">

                <div className="text-xl font-bold">
                    Enter your name:
                </div>
                <div className="grid border rounded">
                    <input
                        className="p-2.5"
                        placeholder="Name"
                        required
                        value={name}
                        onChange={e => setName(e.target.value)}
                    />
                    <input
                        className="p-2.5 border-t"
                        placeholder="Surname"
                        required
                        value={surname}
                        onChange={e => setSurname(e.target.value)}
                    />
                </div>

                <button
                    className="p-2 rounded bg-red-700 text-white hover:bg-red-800 transition disabled:opacity-50"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Registering..." : "Continue"}
                </button>
            </div>

        </form>
    )
}

export default UserLogin