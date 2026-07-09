import { Navigate } from "react-router-dom";


function ProtectedRoute({children}){


const login = localStorage.getItem("isLogin");


if(!login){

return <Navigate to="/" />

}


return children;


}


export default ProtectedRoute;