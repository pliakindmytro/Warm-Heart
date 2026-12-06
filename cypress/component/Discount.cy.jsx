import Discount from "../../src/components/Discount/Discount";

describe("Discount", () => {
  beforeEach(() => {
    cy.mount(<Discount />);
  });

  it("renders the title", () => {
    cy.contains("Get 20% off").should("be.visible");
    cy.contains("your first purchase").should("be.visible");
  });

  it("renders the description", () => {
    cy.contains("Subscribe to our newsletter and get a promo code for a 20% discount!").should(
      "be.visible",
    );
  });

  it("renders the Form component", () => {
    cy.get("form").should("exist");
  });
});
