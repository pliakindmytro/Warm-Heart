import { createContext, useContext, useReducer } from "react";

const ShoppingCartContext = createContext();

const initialState = [{ id: 1, count: 2 }];

const reducer = (state, action) => {
  switch (action.type) {
    case "cart/addItem": {
      const existingItem = state.find((product) => product.id === action.payload.id);

      if (existingItem) {
        return state.map((product) =>
          product.id === action.payload.id
            ? { ...product, count: product.count + action.payload.count }
            : product,
        );
      }

      return [...state, action.payload];
    }

    case "cart/deleteItem":
      return state.filter((product) => Number(product.id) !== Number(action.payload));

    case "cart/increase":
      return state.map((product) =>
        Number(product.id) === Number(action.payload)
          ? { ...product, count: product.count + 1 }
          : product,
      );

    case "cart/decrease":
      return state.map((product) =>
        Number(product.id) === Number(action.payload)
          ? { ...product, count: product.count - 1 }
          : product,
      );

    default:
      throw new Error("Unknown action type");
  }
};

function ShoppingCartProvider({ children }) {
  const [cart, dispatch] = useReducer(reducer, initialState);

  const cartLength = cart.length;

  return (
    <ShoppingCartContext.Provider value={{ cart, cartLength, dispatch }}>
      {children}
    </ShoppingCartContext.Provider>
  );
}

const useShoppingCart = () => {
  const context = useContext(ShoppingCartContext);
  if (context === undefined)
    throw new Error("ShoppingCartContext was used outside ShoppingCartProvider");
  return context;
};

export { ShoppingCartProvider, useShoppingCart };
