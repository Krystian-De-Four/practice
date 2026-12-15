import "./ThemeToggle.css"
import { useTheme } from "../../contexts/ThemeContext";

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button className="toggle-theme-btn" onClick={toggleTheme}>
            {theme == "light-theme" ? "Dark Mode" : "Light Mode"}
        </button>
    )
}