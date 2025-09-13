import { configureStore } from '@reduxjs/toolkit';

const rootReducer = (state = {}, action) => {
    // Add your reducers here
    return state;
};

const store = configureStore({
    reducer: rootReducer,

});


export default store;