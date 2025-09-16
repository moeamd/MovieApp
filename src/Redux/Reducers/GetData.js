import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchMovies = createAsyncThunk("movies/fetchMovies", async(genreId, { rejectWithValue })=> {
    try {
            const res = await axios.get(
            `https://api.themoviedb.org/3/discover/movie?api_key=32953536f457d5010a0a983a0aa023e9&with_genres=${genreId}`
            );
            return { genreId, movies: res.data.results };
    }catch(err) {
        console.log(err);
        return rejectWithValue(err.response?.data || err.message);
    }
}) 


const moviesSlice  = createSlice({
    name:"movies",
    initialState:{
        data:{},
        isLoading:false,
        error:null
    },
    reducers:{},
    extraReducers:(builder)=> {
        builder
            .addCase(fetchMovies.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchMovies.fulfilled, (state, action) => {
                state.isLoading = false;
                state.data[action.payload.genreId] = action.payload.movies;
            })
            .addCase(fetchMovies.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            });
    }
})

export const moviesReducer =  moviesSlice.reducer;