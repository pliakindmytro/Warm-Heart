import LastViewedCard from "../../src/components/LastViewedCard/LastViewedCard";

describe("LastViewedCard", () => {
  const card = {
    id: 14,
    name: "Wool Blanket",
    image: "/images/blanket.jpg",
  };

  beforeEach(() => {
    cy.mount(<LastViewedCard card={card} />);
  });

  it("renders the product image", () => {
    cy.get("img").should("exist");
  });

  it("renders the correct image source", () => {
    cy.get("img").should("have.attr", "src", "/images/blanket.jpg");
  });

  it("renders the product name as image alt text", () => {
    cy.get("img").should("have.attr", "alt", "Wool Blanket");
  });
});
