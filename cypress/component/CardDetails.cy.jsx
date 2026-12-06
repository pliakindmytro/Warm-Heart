import { MemoryRouter, Route, Routes } from "react-router-dom";

import { ShoppingCartProvider } from "../../src/contexts/ShoppingCartContext";

import CardDetails from "../../src/components/CardDetails/CardDetails";

describe("CardDetails component", () => {
  const product = {
    id: 5,
    name: "Wool Blanket",
    price: 120,
    image: "/images/blanket.jpg",
    size: "Large",
    color: "Beige",
  };

  const mountComponent = () => {
    cy.mount(
      <ShoppingCartProvider>
        <MemoryRouter initialEntries={["/product/5"]}>
          <Routes>
            <Route path="/product/:id" element={<CardDetails />} />
          </Routes>
        </MemoryRouter>
      </ShoppingCartProvider>,
    );
  };

  it("renders loader while product is loading", () => {
    cy.intercept("GET", "http://localhost:3001/products/5", {
      delay: 1000,
      body: product,
    }).as("getProduct");

    mountComponent();

    cy.get("svg").should("exist");
  });

  it("renders product details after successful request", () => {
    cy.intercept("GET", "http://localhost:3001/products/5", {
      statusCode: 200,
      body: product,
    }).as("getProduct");

    mountComponent();

    cy.wait("@getProduct");

    cy.contains("Wool Blanket").should("be.visible");
    cy.contains("€120").should("be.visible");
    cy.contains("Large").should("be.visible");
    cy.contains("Beige").should("be.visible");
  });

  it("renders product image", () => {
    cy.intercept("GET", "http://localhost:3001/products/5", {
      statusCode: 200,
      body: product,
    }).as("getProduct");

    mountComponent();

    cy.wait("@getProduct");

    cy.get("img")
      .should("have.attr", "src", "/images/blanket.jpg")
      .and("have.attr", "alt", "Wool Blanket");
  });

  it("renders product tabs", () => {
    cy.intercept("GET", "http://localhost:3001/products/5", {
      statusCode: 200,
      body: product,
    }).as("getProduct");

    mountComponent();

    cy.wait("@getProduct");

    cy.contains("button", "Description").should("be.visible");
    cy.contains("button", "Details").should("be.visible");
    cy.contains("button", "Delivery").should("be.visible");
  });
});
