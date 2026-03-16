import { createBrowserRouter } from "react-router";
import App from "../../App";
import ErrorPage from "../ErrorPage/ErrorPage";
import About from "../About/About";
import LayOut from "../LayOut/LayOut";
import Posts from "../Posts/Posts";
import Users from "../Users/Users";
import Login from "../Login/Login";
import axios from 'axios';
import User from "../Users/User";
import UserPost from "../Users/UserPost";


const routes = createBrowserRouter([
    {
        path: '/',
        Component:LayOut,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                index:true,
                path: '/',
                element:<App/>
            },
            {
                path: '/about',
                element:<About></About>
            },
            {
                path: '/posts',
                loader: async () => {
                    
                    const res = await axios.get(`https://dummyjson.com/posts`);
                    // console.log(res.data.posts);
                    
                    return res.data.posts;
                    
                },
                element:<Posts></Posts>
            },
            {
                path: '/user/:id',
                loader: async({ params }) => {
                    const res = await axios.get(`https://dummyjson.com/users/${params.id}`)
                    console.log(res.data);
                    
                    return res.data
                },
                element:<UserPost></UserPost>
            },
            {
                path: '/users',
                loader: async () => {

                    const res = await axios.get(`https://dummyjson.com/users`);
                    // console.log(res.data);

                    return res.data.users;

                },
                element:<Users></Users>
            }
        ]
    },
    {
        path: '/login',
        Component:Login
    }
])

export default routes;