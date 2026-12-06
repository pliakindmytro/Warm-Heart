import { MemoryRouter, Route, Routes } from "react-router-dom";

import Comfort from "../../src/components/Comfort/Comfort";

import { LastViewedProvider } from "../../src/contexts/LastViewedContext";

describe("Comfort component", () => {
  const product = {
    id: 14,
    name: "Wool Blanket",
    image: "/images/blanket.jpg",
  };

  const mountComponent = () => {
    cy.mount(
      <LastViewedProvider>
        <MemoryRouter initialEntries={["/"]}>
          <Routes>
            <Route path="/" element={<Comfort />} />
            <Route path="/shop/:id" element={<h1>Shop page</h1>} />
          </Routes>
        </MemoryRouter>
      </LastViewedProvider>,
    );
  };

  it("renders title and description", () => {
    cy.intercept("GET", "http://localhost:3001/products/14", {
      statusCode: 200,
      body: product,
    });

    mountComponent();

    cy.contains("Create comfort").should("be.visible");
    cy.contains("in home").should("be.visible");
    cy.contains("Go to shop").should("be.visible");
  });

  it("renders loader while product is loading", () => {
    cy.intercept("GET", "http://localhost:3001/products/14", {
      delay: 1000,
      body: product,
    }).as("getProduct");

    mountComponent();

    cy.get('[class*="loader"]').should("exist");
  });

  it("renders product after successful request", () => {
    cy.intercept("GET", "http://localhost:3001/products/14", {
      statusCode: 200,
      body: product,
    }).as("getProduct");

    mountComponent();

    cy.wait("@getProduct");

    cy.contains("Wool Blanket").should("be.visible");
    cy.get("img")
      .should("have.attr", "src", "/images/blanket.jpg")
      .and("have.attr", "alt", "Wool Blanket");
  });

  it("navigates to shop when clicking product image", () => {
    cy.intercept("GET", "http://localhost:3001/products/14", {
      statusCode: 200,
      body: product,
    });

    mountComponent();

    cy.get("img").click();

    cy.contains("Shop page").should("be.visible");
  });

  it("navigates to shop when clicking Go to shop", () => {
    cy.intercept("GET", "http://localhost:3001/products/14", {
      statusCode: 200,
      body: product,
    });

    mountComponent();

    cy.contains("Go to shop").click();

    cy.contains("Shop page").should("be.visible");
  });
});
