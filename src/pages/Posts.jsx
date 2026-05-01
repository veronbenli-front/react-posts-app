import React, { useMemo, useState, useRef, useEffect } from 'react';
import '../css/App.css';
import Postlist from '../components/Postlist';
import MyButton from '../components/UI/button/MyButton';
import PostForm from '../components/PostForm';
import PostFilter from '../components/PostFilter';
import MyModal from '../components/UI/MyModal/MyModal';
import { usePosts } from '../hooks/usePost';
import PostService from '../API/PostService';
import Loader from '../components/UI/Loader/Loader';
import { useFetching } from '../hooks/useFetching';
import getPages, { getPageArray } from '../components/utils/pages';
import Pagination from '../components/UI/pagination/Pagination';

function Posts() {

    const [posts, setPost] = useState([])
    const [filter, setFilter] = useState({ sort: '', query: '' })
    const [modal, setModal] = useState(false)
    const [totalPages, setTotalPages] = useState(0)
    const [page, setPage] = useState(1)
    const [limit, setLimit] = useState(10)

    const sortedAndSearchedPosts = usePosts(posts, filter.sort, filter.query)
    const pageArray = getPageArray(totalPages)


    const [fetchPosts, isLoading, error] = useFetching(async () => {
        const response = await PostService.getAll(limit, page);
        setPost(response.data);
        const totalCount = response.headers['x-total-count'];
        setTotalPages(getPages(totalCount, limit));
    });

    useEffect(() => {
        fetchPosts();
    }, [page]);

    const createPost = (post) => {
        setPost([...posts, post])
        setModal(false)
    }

    const removePost = (post) => {
        setPost(posts.filter(p => p.id !== post.id))
    }

    const changePage = (page) => {
        setPage(page)
    }

    return (
        <div className='App'>
            <MyButton onClick={() => setModal(true)}>
                Создать пост
            </MyButton>
            <MyModal visible={modal} setVisible={setModal}>
                <PostForm create={createPost} />
            </MyModal>
            <hr style={{ margin: "15px 0" }} />
            <PostFilter
                filter={filter}
                setFilter={setFilter}
            />
            {error && <h1>Произошла ошибка {error}</h1>}
            {isLoading ? <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}><Loader /></div> :
                <Postlist remove={removePost} posts={sortedAndSearchedPosts} title="Список постов" />
            }
            <Pagination
                page={page}
                totalPages={totalPages}
                changePage={changePage}
            />
        </div>
    );
}

export default Posts;