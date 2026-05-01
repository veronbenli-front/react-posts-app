import { Routes, Route, Navigate } from 'react-router-dom'
import { routes } from '../../../router/index.jsx'

const AppRouter = () => {
    return (
        <Routes>
            {routes.map(route => (
                <Route exact={route.exact} path={route.path} element={route.element} />
            ))}
            <Route path="*" element={<Navigate to="/posts" />} />
        </Routes>
    )
}

export default AppRouter