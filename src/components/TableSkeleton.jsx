import Skeleton from "./Skeleton";

const TableSkeleton = () => {
    return (
        <div className="table-container">
            <h2>
                Top Performing Posts
            </h2>
            {
                Array(5)
                    .fill(0)
                    .map((_, i) => (
                        <div
                            className="table-loading-row"
                            key={i}
                        >
                            <Skeleton className="row-box" />
                            <Skeleton className="row-box" />
                            <Skeleton className="row-box" />
                        </div>
                    ))
            }
        </div>
    )
}

export default TableSkeleton;