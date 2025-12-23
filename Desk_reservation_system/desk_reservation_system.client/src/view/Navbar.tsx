import UserService from "../services/UserService";
import { useEffect, useRef, useState } from "react";
import type User from "../model/User";

type NavbarProps = {
    users: User[];
    onSelectUser: (idUser: number) => void;
};

function Navbar(props: NavbarProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [filteredUsers, setFilteredUsers] = useState<User[]>([]);

    const toggleDropdown = () => setOpen(!open);

    const handleLogout = () => {
        UserService.clearUser();
        window.location.reload();
    };

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setFilteredUsers([]);
                setOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        if (!search.trim()) {
            setFilteredUsers([]);
            return;
        }

        const lower = search.toLowerCase();
        setFilteredUsers(
            props.users
                .filter(u => `${u.name} ${u.surname}`.toLowerCase().includes(lower))
                .slice(0, 10)
        );
    }, [search, props.users]);

    const handleSelectUser = (idUser: number) => {
        props.onSelectUser(idUser);
        setSearch("");
        setFilteredUsers([]);
    };

    return (
        <header className="bg-red-700 text-white p-4 flex justify-between items-center">
            <div className="text-xl font-bold">Desk reservation system</div>

            <div ref={ref} className="flex items-center gap-4">

                {/* SEARCH */}
                <div className="relative">
                    <input
                        className="p-2 rounded bg-neutral-800"
                        type="text"
                        placeholder="Search users..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    {filteredUsers.length > 0 && (
                        <ul className="absolute bg-gray-200 text-black w-full mt-1 rounded shadow z-50">
                            {filteredUsers.map(user => (
                                <li
                                    key={user.idUser}
                                    className="p-2 hover:bg-red-600 cursor-pointer hover:text-white text-left px-2 border"
                                    onClick={() => handleSelectUser(user.idUser)}
                                >
                                    {user.name} {user.surname}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* USER MENU */}
                <div className="relative">
                    <span
                        className="cursor-pointer bg-red-900 p-3 rounded hover:bg-red-800 w-full"
                        onClick={toggleDropdown}
                    >
                        {UserService.getName()} {UserService.getSurname()} ▾
                    </span>

                    {open && (
                        <div className="absolute right-0 mt-4 bg-gray-200 text-black rounded shadow-lg border">
                            <button
                                className="p-2 hover:bg-red-600 cursor-pointer hover:text-white"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>

            </div>
        </header>
    );
}


export default Navbar