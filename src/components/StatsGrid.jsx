import { stats } from '../data/data'
import StatCard from './StatCard'
import StatSkeleton from './StatSkeleton'

const StatsGrid = ({ loading }) => {
    return (
        <div className='stat-grid'>
            {
                loading ? Array(4).fill(0).map((_, index) => (
                    <StatSkeleton key={index} />
                )) :
                    stats.map((stat) => (
                        <StatCard
                            key={stat.title}
                            {...stat}
                        />
                    ))
            }
        </div>
    )
}

export default StatsGrid
