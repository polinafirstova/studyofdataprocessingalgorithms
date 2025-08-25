import React from 'react'
import { Navigate } from 'react-router-dom'
import AccountLayout from '../../components/layout/AccountLayout'
import { useStore } from '../../contexts/StoreContext'

export default function Teacher() {
    const { userStore } = useStore()

    if (!userStore.isLoading && !userStore.isAuth) {
        return <Navigate to="/login" />
    }

    if (!userStore.isAdmin) {
        return <Navigate to="/account" />
    }

    return (
        <div className="flex flex-col gap-8">
            <AccountLayout>

            </AccountLayout>
        </div>
    )
}