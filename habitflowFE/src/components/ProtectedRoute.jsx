import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"

const ProtectedRoute = ({children}) => {
   const loggedinUser = useSelector((state) => state.users.loggedinUser)
   
   const token = useSelector((state) =>
         state.users.token
   )

   if(!loggedinUser || !token){
      return <Navigate to="/" replace/>
   }

   return children;
};

export default ProtectedRoute