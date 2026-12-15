import { createContext, useContext, useState } from "react"
import { useNavigate } from "react-router";

const UserContext = createContext();

export function useUser() {
    return useContext(UserContext)
}


export function UserProvider({ children }) {

    const navigate = useNavigate();

    const [user, setUser] = useState(
        JSON.parse(
            localStorage.getItem("user")
        ) || null

    );

    function login(userData) {
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData))
        navigate("/dashboard")
    };

    function logout(){
        setUser(null);
        localStorage.removeItem("user");
        navigate("/auth")
    }

    return (
        <UserContext.Provider value={{ user, login, logout }}>
            {children}
        </UserContext.Provider>
    )
}