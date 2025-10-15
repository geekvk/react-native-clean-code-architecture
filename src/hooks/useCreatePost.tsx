// src/hooks/useCreatePost.ts
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../redux/store/store"; 
import { createPostAsync, NewPostPayload } from "../redux/store/post/postSlice"; 

// Create typed hooks
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

const useCreatePost = () => {
    // Use the typed dispatch
    const dispatch = useAppDispatch();
    
    const creationStatus = useAppSelector((state) => state.post.creationStatus);
    const creationError = useAppSelector((state) => state.post.creationError);

    const createPostAction = (post: NewPostPayload) => {
        return dispatch(createPostAsync(post)).unwrap(); // this is working.
    };

    return {
        createPostAction,
        creationStatus,
        creationError,
        isSubmitting: creationStatus === 'loading', 
        isCreationSuccess: creationStatus === 'succeeded',
    };
};

export default useCreatePost;