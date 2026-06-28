import React from 'react';
const initialState = {
    cartItems: [],
};

const CardSlice = createSlice(
    {
        name: "app",
        initialState,
        reducers: {
            setapp(state, action) {
                state.cartItems.push(action.payLoad);
            }
        }
    }
)
export const { setapp } = CardSlice.actions;
export default CardSlice.reducers;