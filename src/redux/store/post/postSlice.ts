// src/redux/slices/postSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { createPost, fetchPosts } from '../../../api/posts/postService';

// src/types/PostTypes.ts

export interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

// src/types/ReduxTypes.ts (for state structure)
export interface RootState {
    posts: PostState;
}

export interface PostState {
    //fetch
    list: Post[];
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;

    //create
    creationStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
    creationError: string | null;
}


export interface NewPostPayload {
    title: string;
    body: string;
    userId: number;
}

// --- A. Define the Async Thunk ---
export const fetchPostsAsync = createAsyncThunk<
    Post[], // Return type on success
    void,   // Argument type (none needed)
    {}      // Thunk options
>(
    'posts/fetchPosts',
    async (_, { rejectWithValue }) => {
        try {
            const posts = await fetchPosts();
            return posts; // This becomes the fulfilled action's payload
        } catch (error: any) {
            // Return a custom error message
            return rejectWithValue(error.message || 'Failed to fetch posts');
        }
    }
);

export const createPostAsync = createAsyncThunk<
    Post, // 1. Return type of the payload on success (the full Post object)
    NewPostPayload, // 2. Argument type passed into the thunk (the new post data)
    { state: RootState } 
>(
    'posts/createPost',
    async(newPostData, { rejectWithValue }) => {
        try {
            // Call the service function with the data passed to the thunk
            const createdPost = await createPost(newPostData);
            return createdPost; // This becomes the fulfilled action's payload
        } catch (error: any) {
            return rejectWithValue(error.message || 'Failed to create post');
        }
    }
);

// --- B. Define the Slice and Reducers ---
const initialState: PostState = {
    list: [],
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
    creationStatus : 'idle',
    creationError : null
};

const postSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {
        // (Optional) synchronous reducers can go here
    },
    extraReducers: (builder) => {
        // 1. PENDING: Request started
        builder.addCase(fetchPostsAsync.pending, (state) => {
            state.status = 'loading';
            state.error = null;
        });

        // 2. FULFILLED: Request succeeded
        builder.addCase(fetchPostsAsync.fulfilled, (state, action: PayloadAction<Post[]>) => {
            state.status = 'succeeded';
            state.list = action.payload; // Store the array of posts
        });

        // 3. REJECTED: Request failed
        builder.addCase(fetchPostsAsync.rejected, (state, action) => {
            state.status = 'failed';
            // payload holds the value from rejectWithValue (our error message)
            state.error = action.payload as string || 'Unknown error occurred.';
            state.list = [];
        });

        builder.addCase(createPostAsync.pending, (state) => {
            state.creationStatus = "loading"
            state.creationError = null
        });
        builder.addCase(createPostAsync.fulfilled, (state, action : PayloadAction<Post>) => {
            state.list.unshift(action.payload);

        });
        builder.addCase(createPostAsync.rejected, (state, action) => {
            state.creationStatus = "failed"
            state.creationError = action.payload as string || 'Unknown error occurred.';
        });
    },
});

export default postSlice.reducer;