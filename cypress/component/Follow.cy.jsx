import Follow from "../../src/components/Follow/Follow";

describe("Follow", () => {
  beforeEach(() => {
    cy.mount(<Follow />);
  });

  it("renders the title", () => {
    cy.contains("Follow us").should("be.visible");
    cy.contains("on instagram").should("be.visible");
  });

  it("renders the Instagram username", () => {
    cy.contains("@warm.heart").should("be.visible");
  });

  it("renders all three images with correct alt text", () => {
    cy.get("img").should("have.length", 3);

    cy.get('img[alt="bedroom"]').should("exist");
    cy.get('img[alt="bed"]').should("exist");
    cy.get('img[alt="heart"]').should("exist");
  });

  it("renders the Instagram description", () => {
    cy.contains("On our Instagram, we regularly share the most interesting news.").should(
      "be.visible",
    );

    cy.contains("new products.").should("be.visible");
  });
});
