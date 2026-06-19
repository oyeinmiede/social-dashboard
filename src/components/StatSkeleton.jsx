import Skeleton from "./Skeleton";

const StatSkeleton = () => {
    return (
        <div className="stat-card">
            <Skeleton className="skeleton-icon"/>
            <Skeleton className="skeleton-title"/>
            <Skeleton className="skeleton-value"/>
            <Skeleton className="skeleton-text"/>
        </div>
    )
}

export default StatSkeleton;