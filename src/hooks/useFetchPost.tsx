import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "../redux/store/store"
import { useEffect } from "react";
import { fetchPostsAsync } from "../redux/store/post/postSlice";

const useFetchPost = () => {
    const dispatch = useDispatch<AppDispatch>();
    const status = useSelector((state : RootState) => state.post.status);
    
    useEffect(() => {
        if(status == "idle"){
            dispatch(fetchPostsAsync())
        }
    },[status, dispatch]);
    return status;
}

export default useFetchPost;