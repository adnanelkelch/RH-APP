import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchDashboardStats = createAsyncThunk('dashboard/stats', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/dashboard/stats');
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch stats');
  }
});

export const fetchAttendanceOverview = createAsyncThunk('dashboard/attendance', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/dashboard/attendance-overview');
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message);
  }
});

export const fetchDepartmentDistribution = createAsyncThunk('dashboard/departments', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/dashboard/department-distribution');
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message);
  }
});

export const fetchPayrollSummary = createAsyncThunk('dashboard/payroll', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/dashboard/payroll-summary');
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message);
  }
});

export const fetchRecentActivities = createAsyncThunk('dashboard/activities', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/dashboard/recent-activities');
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message);
  }
});

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: {
    stats: null,
    attendanceOverview: [],
    departmentDistribution: [],
    payrollSummary: [],
    recentActivities: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardStats.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchDashboardStats.fulfilled, (state, action) => { state.loading = false; state.stats = action.payload; })
      .addCase(fetchDashboardStats.rejected, (state, action) => { state.loading = false; state.error = action.payload || 'Failed to load dashboard'; })
      .addCase(fetchAttendanceOverview.fulfilled, (state, action) => { state.attendanceOverview = action.payload; })
      .addCase(fetchDepartmentDistribution.fulfilled, (state, action) => { state.departmentDistribution = action.payload; })
      .addCase(fetchPayrollSummary.fulfilled, (state, action) => { state.payrollSummary = action.payload; })
      .addCase(fetchRecentActivities.fulfilled, (state, action) => { state.recentActivities = action.payload; });
  },
});

export default dashboardSlice.reducer;
