import { MemoryRouter, Route, Routes } from "react-router-dom";

import { ShoppingCartProvider, useShoppingCart } from "../../src/contexts/ShoppingCartContext";

import AddToCart from "../../src/components/AddToCard/AddToCart";

function CartState() {
  const { cart } = useShoppingCart();

  return (
    <div data-cy="cart-state">
      {cart.map((item) => (
        <div key={item.id}>
          Product {item.id}: {item.count}
        </div>
      ))}
    </div>
  );
}

describe("AddToCart component", () => {
  const mountComponent = () => {
    cy.mount(
      <ShoppingCartProvider>
        <MemoryRouter initialEntries={["/product/5"]}>
          <Routes>
            <Route
              path="/product/:id"
              element={
                <>
                  <AddToCart />
                  <CartState />
                </>
              }
            />
          </Routes>
        </MemoryRouter>
      </ShoppingCartProvider>,
    );
  };

  it("renders counter with initial count", () => {
    mountComponent();

    cy.contains("1").should("be.visible");
  });

  it("adds product to cart with correct id and count", () => {
    mountComponent();

    cy.get('[data-cy="cart-state"]').should("not.contain", "Product 5");

    cy.contains("Add to Cart").click();

    cy.get('[data-cy="cart-state"]').should("contain", "Product 5: 1");
  });

  it("updates count before adding product to cart", () => {
    mountComponent();

    cy.get("button").last().click();

    cy.contains("2").should("be.visible");

    cy.contains("Add to Cart").click();

    cy.get('[data-cy="cart-state"]').should("contain", "Product 5: 2");
  });
});
