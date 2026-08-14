import { createSlice } from "@reduxjs/toolkit";

const cartSlice=createSlice({
    name:'cart',
    initialState:{
        items:[]
    },
    reducers:{
        addItem=(state,action)=>{
state.item.push(action.payload)
        },
        removeItem:(state,action)=>{
            state.items.pop();
        }
        
    }
})