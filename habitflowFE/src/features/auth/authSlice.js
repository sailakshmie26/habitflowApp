import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import api from "../../utils/api"

const storedUser = JSON.parse(localStorage.getItem('currentUser'))

// const initialState = {
//     users: storedUser || [] ,
//     loggedinUser : currentUser || null
// }

export const register = createAsyncThunk(
    "users/register",
    async (FormData, {rejectWithValue}) => {
        try {
            const {data} = await api.post("/auth/register", formData)
            return data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Registration failed"
            )
        }
    }
);

export const loginUser = createAsyncThunk(
    "users/login",
    async(formData, {rejectWithValue}) => {
        try{
            const {data} = await api.post("/auth/login", formData);
            return data;
        } catch (error){
            return rejectWithValue(
                error.response?.data?.message || "Login failed"
            )
        }
    }
)

const authSlice = createSlice({
    name: 'users',
    initialState: {
        users: [],
        loggedinUser: storedUser || null,
        token: localStorage.getItem("token") || null,
        status: "idle",
        error: null,
    },
    reducers: {
        logoutUser: (state) => {
            localStorage.removeItem("token");
            localStorage.removeItem("currentUser");
            state.loggedinUser = null;
            state.token = null;
            state.status = "idle";
            state.error = null;
        },
       
    },

    extraReducers: (builder) => {
        builder.addCase(loginUser.pending, (state) => {
            state.status = "loading";
            state.error = null;
        })
        .addCase(loginUser.fulfilled, (state, action) => {
            state.status = "succeeded";
            state.loggedinUser = {
                _id: action.payload._id,
                name: action.payload.name,
                email: action.payload.email,
            };
            state.token = action.payload.token;

            localStorage.setItem("curentUser", JSON.stringify(state.loggedinUser));
            localStorage.setItem("token", action.payload.token);
        })
        .addCase(loginUser.rejected, (state,action) => {
            state.status = "loading";
            state.error = action.payload;
        })
        .addCase(register.pending, (state) => {
            state.status = "loading";
            state.error = null;
        })
        .addCase(register.fulfilled, (state) => {
            state.status = "success";
        })
        .addCase(register.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.payload;
        })
    }
})

export const {logoutUser} = authSlice.actions;
export default authSlice.reducer;