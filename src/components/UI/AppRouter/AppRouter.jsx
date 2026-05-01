import { Routes, Route, Navigate } from 'react-router-dom'
import { privateRoutes, publicRoutes } from '../../../router/index.jsx'
import { AuthContext } from '../../../context'
import { useContext } from 'react'
import Loader from '../Loader/Loader'


const AppRouter = () => {
    const { isAuth, isLoading } = useContext(AuthContext)

    if(isLoading) {
        return <Loader />
    }

    return (
        isAuth
            ? <Routes>
                {
                    privateRoutes.map(route => (
                        <Route key={route.path} exact={route.exact} path={route.path} element={route.element} />
                    ))
                }
                <Route path="*" element={<Navigate to="/posts" />} />
            </Routes>
            :
            <Routes>
                {
                    publicRoutes.map(route => (
                        <Route key={route.path} exact={route.exact} path={route.path} element={route.element} />
                    ))
                }
                <Route path="*" element={<Navigate to="/login" />} />
            </Routes>
    )
}

export default AppRouter