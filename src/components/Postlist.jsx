import React from 'react'
import Postitems from './Postitems'

const Postlist = ({ posts, title, remove }) => {

    if (!posts.length) {
        return (
            <div style={{ textAlign: 'center' }}>
                <h1>Посты не найдены</h1>
            </div>
        )
    }

    return (
        <div>
            <h1 style={{ textAlign: 'center' }}>{title}</h1>
            {posts.map((post, index) => (
                <Postitems remove={remove} number={index + 1} key={post.id} post={post} />
            ))
            }
        </div>
    )
}

export default Postlist;