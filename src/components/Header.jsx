import {
    FiMoon,
    FiSun
} from "react-icons/fi";

const Header = ({ theme, setTheme }) => {
    return (
        <div className="header">
            <div className="header-info">
                <h2>Social Media Dashboard</h2>
                <h4>Track your growth and engagement</h4>
            </div>

            <button
                className="theme-toggle"
                onClick={() =>
                    setTheme(
                        theme === "dark"
                            ? "light"
                            : "dark"
                    )
                }
            >
                {theme === "dark"
                    ? <FiSun />
                    : <FiMoon />
                }
            </button>
        </div>
    )
}

export default Header