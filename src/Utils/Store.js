import setapp from './CardSlice';
import React from 'react';
const store = configureStore({
    reducers: {
        cart: setapp,
    },


});
export default store;