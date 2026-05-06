import { createContext, useReducer } from "react";


const CartContext = createContext();

const initialState = { products: [] };

const reducer = (state, action) => {
    switch (action.type) {
        case "inc":
            return {
                ...state, products: state.products.map((item) => (
                    item._id === action.payload ?
                        {
                            ...item, cartQty: item.cartQty + 1 , quantity:item.quantity -1
                        } : item
                ))
            };

        case 'dec':
            return {
                ...state, products: state.products.map((item) => (
                    item._id === action.payload ?
                        {
                            ...item, cartQty: item.cartQty - 1,quantity:item.quantity +1
                        } : item
                ))
            };
        default:
            return state;
    }
}
const CartProvider = ({ children }) => {
    const [state, dispatch] = useReducer(reducer, initialState);
    
    return (<CartContext.Provider value={ {state, dispatch} }>          { children }
    </CartContext.Provider>);
}


export  {
  CartContext,
  CartProvider
};





