import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import API from "../../utils/api"

const storedUser = JSON.parse(localStorage.getItem('currentUser'))

const initialState = {
    loggedinUser: storedUser || null,
    token: localStorage.getItem("token") || null,
    loading: false,
    error: null,
}

//REGISTER
export const register = createAsyncThunk(
    "users/register",
    async (formData, {rejectWithValue}) => {
        try {
            const {data} = await API.post("/auth/register", formData)
            return data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Registration failed"
            )
        }
    }
);

//LOGIN
export const loginUser = createAsyncThunk(
    "users/login",
    async(formData, {rejectWithValue}) => {
        try{
            const {data} = await API.post("/auth/login", formData);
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
    initialState,
    reducers: {
        logoutUser: (state) => {
            state.loggedinUser = null;
            state.token = null;
            
            localStorage.removeItem("token");
            localStorage.removeItem("currentUser");
            
        },
       
    },

    extraReducers: (builder) => {
        builder
        //REGISTER
        .addCase(register.pending, (state) => {
            state.loading = true;
        })
        .addCase(register.fulfilled, (state) => {
            state.loading = false;
        })
        .addCase(register.rejected, (state, action) => {
            state.loading = false;
        })

        //LOGIN
        .addCase(loginUser.pending, (state) => {
            state.loading = true;
        })
        .addCase(loginUser.fulfilled, (state, action) => {
            state.loading = false;

            state.loggedinUser = {
                id: action.payload._id,
                username: action.payload.username,
                email: action.payload.email,
                city: action.payload.city,
            };
            state.token = action.payload.token;

            localStorage.setItem("token", action.payload.token);
            localStorage.setItem("currentUser", JSON.stringify(state.loggedinUser));
        })

        .addCase(loginUser.rejected, (state,action) => {
            state.loading = false;
        })  
    }
})

export const {logoutUser} = authSlice.actions;
export default authSlice.reducer;