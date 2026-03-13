import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import * as service from '@/services/allocationService';
import { Allocation, CreateAllocationDto, UpdateAllocationDto } from '@/types/allocation';

interface AllocationsState {
  items: Allocation[];
  loading: boolean;
  submitting: boolean;
  error: string | null;
  selectedAllocation: Allocation | null;
}

const initialState: AllocationsState = {
  items: [],
  loading: false,
  submitting: false,
  error: null,
  selectedAllocation: null,
};

export const fetchAllocations = createAsyncThunk(
  'allocations/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await service.getAllocations();
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const addAllocation = createAsyncThunk(
  'allocations/add',
  async (data: CreateAllocationDto, { rejectWithValue }) => {
    try {
      return await service.createAllocation(data);
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const editAllocation = createAsyncThunk(
  'allocations/edit',
  async ({ id, data }: { id: number; data: UpdateAllocationDto }, { rejectWithValue }) => {
    try {
      return await service.updateAllocation(id, data);
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const removeAllocation = createAsyncThunk(
  'allocations/remove',
  async (id: number, { rejectWithValue }) => {
    try {
      await service.deleteAllocation(id);
      return id;
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

const allocationsSlice = createSlice({
  name: 'allocations',
  initialState,
  reducers: {
    setSelectedAllocation: (state, action: PayloadAction<Allocation | null>) => {
      state.selectedAllocation = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllocations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllocations.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchAllocations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(addAllocation.pending, (state) => {
        state.submitting = true;
      })
      .addCase(addAllocation.fulfilled, (state, action) => {
        state.submitting = false;
        state.items.push(action.payload);
      })
      .addCase(addAllocation.rejected, (state, action) => {
        state.submitting = false;
        state.error = action.payload as string;
      })
      .addCase(editAllocation.pending, (state) => {
        state.submitting = true;
      })
      .addCase(editAllocation.fulfilled, (state, action) => {
        state.submitting = false;
        const index = state.items.findIndex((a) => a.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(editAllocation.rejected, (state, action) => {
        state.submitting = false;
        state.error = action.payload as string;
      })
      .addCase(removeAllocation.fulfilled, (state, action) => {
        state.items = state.items.filter((a) => a.id !== action.payload);
      })
      .addCase(removeAllocation.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});

export const { setSelectedAllocation, clearError } = allocationsSlice.actions;
export default allocationsSlice.reducer;
