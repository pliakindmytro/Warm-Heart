import OrderSummary from "../../src/components/OrderSummary/OrderSummary";

describe("OrderSummary", () => {
  const cartProducts = [
    { id: 1, name: "Wool Blanket", price: 100, count: 2 },
    { id: 2, name: "Cotton Blanket", price: 50, count: 3 },
  ];

  beforeEach(() => {
    cy.mount(<OrderSummary cartProducts={cartProducts} />);
  });

  it("renders the title", () => {
    cy.contains("Order summary").should("be.visible");
  });

  it("calculates and displays the subtotal", () => {
    cy.contains("Subtotal:").parent().should("contain", "€350");
  });

  it("displays free shipping", () => {
    cy.contains("Shipping:").parent().should("contain", "free shipping");
  });

  it("displays the total price", () => {
    cy.get("strong").last().should("have.text", "€350");
  });

  it("renders the Checkout button", () => {
    cy.contains("button", "Checkout").should("be.visible");
  });

  it("calculates zero when the cart is empty", () => {
    cy.mount(<OrderSummary cartProducts={[]} />);

    cy.get("strong").eq(0).should("have.text", "€0");
    cy.get("strong").last().should("have.text", "€0");
  });
});
