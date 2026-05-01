import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useFetching } from '../hooks/useFetching'
import PostService from '../API/PostService'
import Loader from '../components/UI/Loader/Loader'
import '../css/App.css';

const PostIdPage = () => {
    const { id } = useParams()
    const [post, setPost] = useState({})
    const [comments, setComments] = useState([])

    const [fetchPostById, isLoading, error] = useFetching(async () => {
        const response = await PostService.getById(id)
        setPost(response.data)
    })

    const [fetchComments, isLoadingComments, errorComments] = useFetching(async () => {
        const response = await PostService.getCommentsById(id)
        setComments(response.data)
    })

    useEffect(() => {
        fetchPostById()
        fetchComments()
    }, [id])

    return (
        <div>
            <h1>Новость № {id}</h1>
            {
                isLoading
                    ? <Loader />
                    : <div className='post__open'>
                        <h2>{post.id}. {post.title}</h2>
                        <p>{post.body}</p>
                    </div>
            }
            <h1>Комментарии</h1>
            {
                isLoadingComments
                    ? <Loader />
                    : <div className='post__comments'>
                        {
                            comments.map((comment, index = 0) => (
                                <div key={comment.id}>
                                    <h3>{index + 1}. {comment.name}</h3>
                                    <span>{comment.email}</span>
                                    <p>{comment.body}</p>
                                </div>
                            ))
                        }
                    </div>
            }
        </div>
    )
}

export default PostIdPage