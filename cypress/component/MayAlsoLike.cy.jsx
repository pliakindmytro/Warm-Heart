import { MemoryRouter } from "react-router-dom";

import MayAlsoLike from "../../src/components/MayAlsoLike/MayAlsoLike";
import { LastViewedProvider } from "../../src/contexts/LastViewedContext";

describe("MayAlsoLike", () => {
  beforeEach(() => {
    cy.intercept("GET", "http://localhost:3001/products?isFeatured=true", {
      body: [
        {
          id: 1,
          name: "Wool Blanket",
          image: "/images/blanket.jpg",
          price: 100,
          isFeatured: true,
        },
        {
          id: 2,
          name: "Cotton Blanket",
          image: "/images/cotton-blanket.jpg",
          price: 120,
          isFeatured: true,
        },
        {
          id: 3,
          name: "Linen Blanket",
          image: "/images/linen-blanket.jpg",
          price: 150,
          isFeatured: true,
        },
      ],
    });

    cy.mount(
      <MemoryRouter>
        <LastViewedProvider>
          <MayAlsoLike />
        </LastViewedProvider>
      </MemoryRouter>,
    );
  });

  it("renders the title", () => {
    cy.contains("You may also like").should("be.visible");
  });

  it("renders the slider images", () => {
    cy.get("img").should("have.length.at.least", 1);
  });

  it("renders the products", () => {
    cy.contains("Wool Blanket").should("exist");
    cy.contains("Cotton Blanket").should("exist");
    cy.contains("Linen Blanket").should("exist");
  });
});
