import { Routes, Route, Navigate } from 'react-router-dom'
import { privateRoutes, publicRoutes } from '../../../router/index.jsx'


const AppRouter = () => {
    const isAuth = true
    return (
        <Routes>
            {isAuth ? (
                privateRoutes.map(route => (
                    <Route exact={route.exact} path={route.path} element={route.element} />
                ))
            ) : (
                publicRoutes.map(route => (
                    <Route exact={route.exact} path={route.path} element={route.element} />
                ))
            )}
            <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
    )
}

export default AppRouter