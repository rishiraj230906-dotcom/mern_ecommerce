import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({

    name:"products",

    initialState:{

        products:[],

        featured:[],

        product:null,

        loading:false

    },

    reducers:{

        setProducts:(state,action)=>{

            state.products=action.payload;

        },

        setFeatured:(state,action)=>{

            state.featured=action.payload;

        },

        setProduct:(state,action)=>{

            state.product=action.payload;

        },

        setLoading:(state,action)=>{

            state.loading=action.payload;

        }

    }

});

export const {

setProducts,

setFeatured,

setProduct,

setLoading

}=productSlice.actions;

export default productSlice.reducer;