import User from "../model/User";

class UserService {

    static getName(): string | null {
        return localStorage.getItem("Name");
    }

    static getSurname(): string | null {
        return localStorage.getItem("Surname");
    }

    static getIdUser(): number | null {
        const id = localStorage.getItem("IdUser");
        return id ? Number(id) : null;
    }

    static isLoggedIn() {
        if (!this.getIdUser())
            return false
        else
            return true
    }

    // save user locally
    static saveUser(user: User) {
        localStorage.setItem("Name", user.name);
        localStorage.setItem("Surname", user.surname);
        localStorage.setItem("IdUser", user.idUser.toString());
    }

    // delete user locally
    static clearUser() {
        localStorage.removeItem("Name");
        localStorage.removeItem("Surname");
        localStorage.removeItem("IdUser");
    }

    // validate if user id exists in backend
    static async validateUser(): Promise<boolean> {
        const idUser = this.getIdUser();
        if (!idUser) return false;

        try {
            const response = await fetch(`/api/users/${idUser}`);
            if (response.ok) {
                return true;
            } else {
                this.clearUser();
                return false;
            }
        } catch {
            this.clearUser();
            return false;
        }
    }

    // create user in backend
    static async registerUser(name: string, surname: string): Promise<User> {
        const response = await fetch("/api/users", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ Name: name, Surname: surname })
        });

        if (!response.ok) {
            throw new Error(`Registration failed: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    }

    static async checkIfUsernameExists(name: string, surname: string): Promise<User | null> {
        const response = await fetch(`/api/users/checkUsername?name=${name}&surname=${surname}`, {
            method: "GET",
        });

        if (response.status === 404) {
            return null;
        }

        if (!response.ok) {
            throw new Error(`Check username failed: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    }

    static async getUserList(): Promise<User[]> {
        const response = await fetch(`/api/users`, {
            method: "GET",
        });

        if (!response.ok) {
            throw new Error(`Failed to get users: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    }

    static async GetUser(idUser: number): Promise<User> {
        const response = await fetch(`/api/users/${idUser}`, {
            method: "GET",
        });

        if (!response.ok) {
            throw new Error(`Failed to get user: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    }
}

export default UserService;
