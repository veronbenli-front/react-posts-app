import React, { useState } from 'react'
import MyInput from './UI/input/MyInput';
import MyButton from './UI/button/MyButton';

const PostForm = ({ create }) => {

    const [newPost, setNewPost] = useState({ title: '', body: '' })

    const addNewPost = (e) => {
        e.preventDefault()
        const post = {
            ...newPost,
            id: Date.now(),
        }
        create(post)
        setNewPost({ title: '', body: '' })

    }


    return (
        <form>
            <MyInput
                type="text"
                placeholder='Название поста'
                value={newPost.title}
                onChange={e => setNewPost({ ...newPost, title: e.target.value })}
            />
            <MyInput
                type="text"
                placeholder='Описание поста'
                value={newPost.body}
                onChange={e => setNewPost({ ...newPost, body: e.target.value })}
            />
            <MyButton onClick={addNewPost}>Добавить пост</MyButton>
        </form>
    );
};

export default PostForm;