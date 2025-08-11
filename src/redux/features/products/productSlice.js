import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchProducts = createAsyncThunk( 'products/fetch',
  
    (_, { rejectWithValue }) => {
  
        return axios.get('https://fakestoreapi.com/products')

        .then(res => res.data)

        .catch(err => rejectWithValue(err.response?.data || 'Network error'));
  
    }

);

const productSlice = createSlice({

  name: 'products',
  
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },

});

export default productSlice.reducer;
