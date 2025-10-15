import { useEffect, useState } from "react"
import { Post } from "../types/Post"
import { fetchPosts } from "../api/posts/postService";

const usePost= () => {
    const[posts, setPosts] = useState<Post[]>([]);
    const[isLoading, setIsLoading] = useState<boolean>(true);
    const[error, setError] = useState<string | null>(null);

    const reFetchPosts = async() => {
        setIsLoading(true);
        setError(null);
        try{
            const fetchedPosts = await fetchPosts();
            setPosts(fetchedPosts);
        }catch(error){
            setError("Falied to load posts")

        }finally{
            setIsLoading(false);
        }
    }
    useEffect(() => {
        reFetchPosts();
    },[]);

    return {
        posts,
        isLoading,
        error,
        refetchPosts : reFetchPosts
    };

};
export default usePost;