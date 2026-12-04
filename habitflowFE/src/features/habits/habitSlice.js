import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { loadHabits, saveHabits } from "../../utils/storage";
import { calculateStreak } from "../../utils/streakCalculator";
import API from "../../utils/api"


const formatHabit = (habit) => ({
   id: habit._id,
   userId: habit.user,
   habitName: habit.habitName,
   category: habit.category,
   completedDates: habit.completedDates || [],
   streak:calculateStreak(habit.completedDates || []),

})

//GET HABITS
export const fetchHabits = createAsyncThunk(
   "habits/fetchHabits",
   async (_, {rejectWithValue}) => {
      try{
         const {data} = await API.get("/habits");

         return data.map(formatHabit);
      } catch(error){
         return rejectWithValue(
            error.response?.data?.message || "Unable to fetch habits."
         );
      }
   }
)

//ADD HABIT
export const addHabit = createAsyncThunk(
   "habits/addHabit",
   async (habit, {rejectWithValue}) => {
      try{
         const {data} = await API.post("/habits", {
            habitName: habit.habitName,
            category: habit.category,
         })

         return formatHabit(data)
      } catch (error){
         return rejectWithValue(
            error.response?.data?.message || "Unable to add habit."
         )
      }
   }
)

//DELETE HABIT
export const deleteHabit = createAsyncThunk(
   "habits/deleteHabit",
   async (id, {rejectWithValue}) => {
      try{
         await API.delete(`/habits/${id}`);
         return id;
      } catch (error){
         return rejectWithValue(
            error.response?.data?.message || "Unable to delete habit."
         )
      }
   }
)

//COMPLETE HABIT
export const completedHabit = createAsyncThunk(
   "habits/completedHabit",
   async (id, {rejectWithValue}) => {
      try {
         const {data} = await API.patch(
            `/habits/${id}/toggle`,
            {}
         )
         return formatHabit(data);
      } catch (error){
         return rejectWithValue( 
         error.response?.data?.message || "Unable to complete habit."

        )
      }
   }
)

//UNDO COMPLETION
export const undoCompletedHabit = createAsyncThunk(
   "habits/undoCompletedHabit",
   async(id, {rejectWithValue}) => {
      try{
         const {data} = await API.patch(
            `/habits/${id}/toggle`,
            {}
         )
         return formatHabit(data);

      } catch (error){
         return rejectWithValue(
         error.response?.data?.message || "Unable to undo completion"
        )
      }
   }
)

//EDIT HABIT
export const editHabit = createAsyncThunk(
   "habits/editHabit",
   async (habit, {rejectWithValue}) => {
      try {
         const {data} = await API.put(
            `/habits/${habit.id}`,
            {
               habitName: habit.habitName,
               category: habit.category,
            }
         )

         return formatHabit(data)
      } catch (error){
         return rejectWithValue(
            error.response?.data?.message || "Unable to edit habit"
         )
      }
   }
)


const initialState = {
    habits : [],
    loading: false,
    error: null,
}

const habitSlice = createSlice({
   name:'habits',
   initialState,
   reducers: {},
   
   extraReducers: (builder) => {
      builder

      .addCase(fetchHabits.pending, (state) => {
         state.loading = true;
      })

      .addCase(fetchHabits.fulfilled, (state, action) => {
         state.loading = false;
         state.habits = action.payload;
      })

      .addCase(fetchHabits.rejected, (state, action) => {
         state.loading = false;
         state.error = action.payload;
      })

      .addCase(addHabit.fulfilled, (state, action) => {
         state.habits.unshift(action.payload);
      })

      .addCase(deleteHabit.fulfilled, (state, action) => {
         state.habits = state.habits.filter(
            (habit) => habit.id !== action.payload
         )
      })

      .addCase(completedHabit.fulfilled, (state, action) =>{
         const index = state.habits.findIndex(
            (habit) => habit.id === action.payload.id
         )

         if(index !== -1){
            state.habits[index] = action.payload;
         }
      })

      .addCase(undoCompletedHabit.fulfilled, (state, action) => {
         const index = state.habits.findIndex(
            (habit) => habit.id === action.payload.id
         )

         if(index !== -1){
            state.habits[index] = action.payload;
         }
      })

      .addCase(editHabit.fulfilled, (state, action) => {
         const index = state.habits.findIndex(
            (habit) => habit.id === action.payload.id
         )

         if(index !== -1){
            state.habits[index] = action.payload;
         }
      })

   }
   }
)

export default habitSlice.reducer;
