import React from 'react'
import { Link } from 'react-router-dom'
import UserCard from '../cards/UserCard'

export default function UserList({ users }) {
    return (
        <>
            {users?.length > 0 ? (
                <div className="flex flex-col gap-8 self-start">
                    {users?.map((user) => (
                        <Link
                            to={`/users/${user._id}`}
                            className="book-link-another-page"
                            key={user._id}
                        >
                            <UserCard user={user} />
                        </Link>
                    ))}
                </div>
            ) : (
                <div>Нет пользователей</div>
            )}
        </>
    )
}
