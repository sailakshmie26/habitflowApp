import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"

const ProtectedRoute = ({children}) => {
   const {loggedinUser, token} = useSelector((state) => state.users)
   return loggedinUser && token ? children : <Navigate to={'/'} replace/>
}

export default ProtectedRoute