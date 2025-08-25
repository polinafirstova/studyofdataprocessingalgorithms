import React from 'react';

export default function UserCard(props) {
    return (
        <div className='border border-solid border-black rounded-xl p-4'>
            <h1 className='text-base'>{props.user.lastname} {props.user.firstname} {props.user.patronymic}</h1>
        </div>
    );
}
