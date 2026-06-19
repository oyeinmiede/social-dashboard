import { activities } from "../data/data"

const ActivityFeed = () => {
    return (
        <ul className="activity-feed">
            <h2>Recent Activities</h2>
            {activities.map((activity, index) => (
                <li key={index}>{activity}</li>
            ))}
        </ul>
    )
}

export default ActivityFeed
