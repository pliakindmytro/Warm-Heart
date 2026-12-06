import { MemoryRouter } from "react-router-dom";

import { ShoppingCartProvider } from "../../src/contexts/ShoppingCartContext";

import Bag from "../../src/components/Bag/Bag";

describe("Bag component", () => {
  const mountComponent = (props = {}) => {
    cy.mount(
      <ShoppingCartProvider>
        <MemoryRouter>
          <Bag {...props} />
        </MemoryRouter>
      </ShoppingCartProvider>,
    );
  };

  it("renders cart link with text", () => {
    mountComponent();

    cy.contains("Cart").should("be.visible");
    cy.get("a").should("have.attr", "href", "/cart");
  });

  it("renders cart icon by default", () => {
    mountComponent();

    cy.get("svg").should("exist");
  });

  it("hides cart icon when logo is false", () => {
    mountComponent({ logo: false });

    cy.get("svg").should("not.exist");
  });

  it("applies custom classCart", () => {
    mountComponent({ classCart: "custom-cart" });

    cy.get("p").should("have.class", "custom-cart");
  });
});
