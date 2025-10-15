import { createSlice } from "@reduxjs/toolkit"

interface CounterState{
    value : number
};

const initialState : CounterState = {
    value : 0
} 

const counterSlice = createSlice({
    name : "counter",
    initialState,
    reducers :{
        increament : (state, action) => {
            state.value += action.payload;
        },
        decrement : (state, action) => {
            state.value += action.payload;
        }
    }
});

export const { increament, decrement } = counterSlice.actions;
export default counterSlice.reducer;