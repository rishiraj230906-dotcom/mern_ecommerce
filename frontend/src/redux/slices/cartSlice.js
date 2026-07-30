import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({

    name:"cart",

    initialState:{

        cart:null,

        loading:false

    },

    reducers:{

        setCart:(state,action)=>{

            state.cart=action.payload;

        },

        clearCart:(state)=>{

            state.cart=null;

        },

        setLoading:(state,action)=>{

            state.loading=action.payload;

        }

    }

});

export const {

setCart,

clearCart,

setLoading

}=cartSlice.actions;

export default cartSlice.reducer;