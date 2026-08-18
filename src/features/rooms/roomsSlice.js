import { createSlice } from "@reduxjs/toolkit";
import { rooms } from "../../data/mockData";

const roomsSlice = createSlice({
  name: "rooms",
  initialState: {
    all: rooms,
    filtered: rooms,
    filters: { type: "", priceMax: 100000, capacity: 0 },
    search: "",
  },
  reducers: {
    setFilter(state, action) {
      state.filters = { ...state.filters, ...action.payload };
      state.filtered = state.all.filter((r) => {
        const typeOk = !state.filters.type || r.type === state.filters.type;
        const priceOk = r.price <= state.filters.priceMax;
        const capOk = !state.filters.capacity || r.capacity.adults >= state.filters.capacity;
        const searchOk = !state.search || r.name.toLowerCase().includes(state.search.toLowerCase());
        return typeOk && priceOk && capOk && searchOk;
      });
    },
    setSearch(state, action) {
      state.search = action.payload;
      state.filtered = state.all.filter((r) => {
        const typeOk = !state.filters.type || r.type === state.filters.type;
        const priceOk = r.price <= state.filters.priceMax;
        const searchOk = !action.payload || r.name.toLowerCase().includes(action.payload.toLowerCase()) || r.type.toLowerCase().includes(action.payload.toLowerCase());
        return typeOk && priceOk && searchOk;
      });
    },
    clearFilters(state) {
      state.filters = { type: "", priceMax: 100000, capacity: 0 };
      state.search = "";
      state.filtered = state.all;
    },
  },
});

export const { setFilter, setSearch, clearFilters } = roomsSlice.actions;
export default roomsSlice.reducer;
