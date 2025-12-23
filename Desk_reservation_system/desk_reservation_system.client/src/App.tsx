import UserLogin from './view/UserLogin';
import SharedDesks from './view/SharedDesks';
import Navbar from './view/Navbar';
import { useEffect, useState } from 'react';
import UserService from './services/UserService';
import type User from './model/User';
import UserProfile from './view/UserProfile';

function App() {
    const [view, setView] = useState<"desks" | "profile">("desks");
    const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
    const [users, setUsers] = useState<User[]>([]);

    const [loggedIn, setLoggedIn] = useState(UserService.isLoggedIn());
    const [checkingUser, setCheckingUser] = useState(true);

    useEffect(() => {
        const checkUser = async () => {
            const valid = await UserService.validateUser();
            setLoggedIn(valid);
            setCheckingUser(false);
        };
        checkUser();
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        setUsers(await UserService.getUserList());
    };

    const handleLogin = (user: any) => {
        UserService.saveUser(user);
        setLoggedIn(true);
        fetchUsers();
    };

    const openProfile = (idUser: number) => {
        setSelectedUserId(idUser);
        setView("profile");
    };

    if (checkingUser)
        return <div>Checking login...</div>;

    return (
        <div>
            {loggedIn ? (
                <>
                    <Navbar
                        users={users}
                        onSelectUser={openProfile}
                    />
                    <main className='flex p-2 justify-center text-center'>
                        {view === "desks" && <SharedDesks />}
                        {view === "profile" && selectedUserId && (
                            <UserProfile idUser={selectedUserId} />
                        )}
                    </main>
                </>
            ) : (
                <main className="flex justify-center items-center text-center min-h-screen">
                    <UserLogin onLogin={handleLogin} />
                </main>
            )
            }
        </div>
    )
}

export default App;