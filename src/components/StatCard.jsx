import {
    FiTrendingUp,
    FiTrendingDown
} from "react-icons/fi";

const StatCard = ({ title, value, change, icon, trend }) => {
    const Icon = icon
    return (
        <div className="stat-card">
            <div className="stat-icon"><Icon /></div>
            <h4>{title}</h4>
            <h3>{value}</h3>
            <div>
                <p className={trend === "up" ? "trend trend-up" : "trend trend-down"}>
                    {change}
                    <div>
                        {trend === "up"
                            ? <FiTrendingUp />
                            : <FiTrendingDown />
                        }
                    </div>
                </p>
            </div>
        </div>
    )
}

export default StatCard
