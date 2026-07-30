import { createSlice } from "@reduxjs/toolkit";

const initialState = {

    user:null,

    token:localStorage.getItem("token"),

    loading:false

};

const authSlice = createSlice({

    name:"auth",

    initialState,

    reducers:{

        loginSuccess:(state,action)=>{

            state.user=action.payload.user;

            state.token=action.payload.token;

            localStorage.setItem(
                "token",
                action.payload.token
            );

        },

        logout:(state)=>{

            state.user=null;

            state.token=null;

            localStorage.removeItem("token");

        },

        setLoading:(state,action)=>{

            state.loading=action.payload;

        }

    }

});

export const {

loginSuccess,

logout,

setLoading

}=authSlice.actions;

export default authSlice.reducer;