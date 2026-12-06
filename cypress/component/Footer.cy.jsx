import Footer from "../../src/components/Footer/Footer";

describe("Footer", () => {
  beforeEach(() => {
    cy.mount(<Footer />);
  });

  it("renders the brand title", () => {
    cy.contains("warm heart").should("be.visible");
  });

  it("renders all navigation sections", () => {
    cy.contains("Info").should("be.visible");
    cy.contains("Customer service").should("be.visible");
    cy.contains("Useful information").should("be.visible");
  });

  it("renders all links in the navigation sections", () => {
    cy.viewport(1280, 720);
    cy.mount(<Footer />);

    const links = [
      "About us",
      "Contacts",
      "Shop",
      "FAQ",
      "Delivery and pickup",
      "Payment",
      "Exchange and return",
      "Help",
      "Suppliers",
      "Buying guides",
      "Principle of operation",
      "Press service",
    ];

    links.forEach((link) => {
      cy.contains("a", link).should("be.visible");
    });
  });

  it("renders three social links", () => {
    cy.get("footer a").filter(":has(svg)").should("have.length", 3);
  });
});
