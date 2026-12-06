import { MemoryRouter } from "react-router-dom";

import AuthLink from "../../src/components/AuthLink/AuthLink";

describe("AuthLink component", () => {
  it("renders both links", () => {
    cy.mount(
      <MemoryRouter>
        <AuthLink />
      </MemoryRouter>,
    );

    cy.get("a").should("have.length", 2);
    cy.contains("Authorization").should("exist");
  });

  it("links navigate to login page", () => {
    cy.mount(
      <MemoryRouter>
        <AuthLink />
      </MemoryRouter>,
    );

    cy.get("a").each(($link) => {
      cy.wrap($link).should("have.attr", "href", "/login");
    });
  });

  it("renders authorization text", () => {
    cy.mount(
      <MemoryRouter>
        <AuthLink />
      </MemoryRouter>,
    );

    cy.contains("a", "Authorization").should("exist");
  });
});
