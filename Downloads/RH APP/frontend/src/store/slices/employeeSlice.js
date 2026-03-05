import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchEmployees = createAsyncThunk('employees/fetchAll', async (params, { rejectWithValue }) => {
  try {
    const response = await api.get('/employees', { params });
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch employees');
  }
});

export const createEmployee = createAsyncThunk('employees/create', async (data, { rejectWithValue }) => {
  try {
    const response = await api.post('/employees', data);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to create employee');
  }
});

export const updateEmployee = createAsyncThunk('employees/update', async ({ id, data }, { rejectWithValue }) => {
  try {
    const response = await api.put(`/employees/${id}`, data);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to update employee');
  }
});

export const deleteEmployee = createAsyncThunk('employees/delete', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/employees/${id}`);
    return id;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to delete employee');
  }
});

const employeeSlice = createSlice({
  name: 'employees',
  initialState: {
    list: [],
    pagination: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => { state.loading = true; })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        const payload = action.payload;
        state.list = Array.isArray(payload) ? payload : (payload?.data ?? []);
        state.pagination = payload?.current_page != null
          ? { current_page: payload.current_page, last_page: payload.last_page, total: payload.total }
          : null;
      })
      .addCase(fetchEmployees.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(createEmployee.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(createEmployee.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        const emp = action.payload;
        if (emp && !state.list.find((e) => e.id === emp.id)) state.list.unshift(emp);
      })
      .addCase(createEmployee.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(updateEmployee.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(updateEmployee.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        const index = state.list.findIndex((e) => e.id === action.payload?.id);
        if (index !== -1 && action.payload) state.list[index] = action.payload;
      })
      .addCase(updateEmployee.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.list = state.list.filter(e => e.id !== action.payload);
      });
  },
});

export const { clearError } = employeeSlice.actions;
export default employeeSlice.reducer;
