import { MemoryRouter, Route, Routes } from "react-router-dom";

import { ShoppingCartProvider } from "../../src/contexts/ShoppingCartContext";
import MainLayout from "../../src/components/MainLayout/MainLayout";

describe("MainLayout", () => {
  beforeEach(() => {
    cy.mount(
      <ShoppingCartProvider>
        <MemoryRouter initialEntries={["/"]}>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<div>Test page content</div>} />
            </Route>
          </Routes>
        </MemoryRouter>
      </ShoppingCartProvider>,
    );
  });

  it("renders the Header component", () => {
    cy.get("header").should("exist");
  });

  it("renders the Outlet content", () => {
    cy.contains("Test page content").should("be.visible");
  });

  it("renders the Footer component", () => {
    cy.get("footer").should("exist");
  });
});
