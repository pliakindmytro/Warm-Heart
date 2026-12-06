import { MemoryRouter } from "react-router-dom";

import NavLinks from "../../src/components/NavLinks/NavLinks";

describe("NavLinks", () => {
  beforeEach(() => {
    cy.mount(
      <MemoryRouter>
        <NavLinks />
      </MemoryRouter>,
    );
  });

  it("renders all navigation links", () => {
    cy.get("nav a").should("have.length", 3);
  });

  it("renders the correct link texts", () => {
    cy.get("nav a").eq(0).should("have.text", "Shop");
    cy.get("nav a").eq(1).should("have.text", "About us");
    cy.get("nav a").eq(2).should("have.text", "Contacts");
  });

  it("renders the correct link destinations", () => {
    cy.get("nav a").eq(0).should("have.attr", "href", "/shop");
    cy.get("nav a").eq(1).should("have.attr", "href", "/");
    cy.get("nav a").eq(2).should("have.attr", "href", "/contacts");
  });

  it("applies the custom className", () => {
    cy.mount(
      <MemoryRouter>
        <NavLinks className="custom-nav" />
      </MemoryRouter>,
    );

    cy.get("nav").should("have.class", "custom-nav");
  });
});
