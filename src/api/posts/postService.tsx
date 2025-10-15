

// src/api/services/postService.ts
import axios from 'axios';
import { Post } from '../../types/Post';
import { defaultClient } from '..';
import { NewPostPayload } from '../../redux/store/post/postSlice';

export const fetchPosts = async (): Promise<Post[]> => {
    try {
        const response = await defaultClient.get("/posts");
        console.log(response.data);
        return response.data;
    } catch (error) {
        // Log error and throw a clean message for the thunk to catch
        console.error("API Error fetching posts:", error);
        throw new Error("Could not connect to the post service.");
    }
};

export const createPost = async(payload : NewPostPayload) : Promise<Post> => {
    try{
        const response = await defaultClient.post('/posts', payload);
        return response.data;
    }catch(error){
       console.error("API Error fetching posts:", error);
        throw new Error("Could not connect to the post service."); 
    }
} 