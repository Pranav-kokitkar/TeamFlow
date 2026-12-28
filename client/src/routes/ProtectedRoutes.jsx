import useAuth from '../hooks/useAuth';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoutes = () => {
    const {user, loading} = useAuth();

    if(loading){
        return <div>Loading...</div>
    }
    if(!user){
        return <Navigate to="/login"  replace={true} />
    }
    return <Outlet/>;
}

export default ProtectedRoutes;