import { useState } from 'react'
import { posts } from '../data/data'
import TableSkeleton from './TableSkeleton'

const PostTable = ({ loading }) => {
    const [search, setSearch] = useState("")
    const filteredPosts = posts.filter((post) =>
        post.title.toLowerCase().includes(search.toLowerCase())
    )

    if (loading) {
        return <TableSkeleton />
    }

    return (
        <div className='table-container'>
            <h2>Top Performing Posts</h2>
            <input
                type="text"
                className='search-input'
                placeholder='Search posts...'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <table className='posts-table'>
                <thead>
                    <tr>
                        <th>Post</th>
                        <th>Likes</th>
                        <th>Comments</th>
                        <th>Shares</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        filteredPosts.length === 0 ?
                            <div className="empty-state">
                                <h3>
                                    No posts found
                                </h3>
                                <p>
                                    Try adjusting your search
                                </p>
                            </div> :
                            filteredPosts.map((post) => (
                                <tr key={post.id}>
                                    <td>{post.title}</td>
                                    <td>{post.likes.toLocaleString()}</td>
                                    <td>{post.comments.toLocaleString()}</td>
                                    <td>{post.shares.toLocaleString()}</td>
                                </tr>
                            )
                            )
                    }
                </tbody>
            </table>
        </div>
    )
}

export default PostTable
