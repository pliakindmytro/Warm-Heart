import Contacts from "../../src/components/Contacts/Contacts";

describe("Contacts", () => {
  beforeEach(() => {
    cy.mount(<Contacts />);
  });

  it("renders the title", () => {
    cy.contains("h2", "Contacts").should("be.visible");
  });

  it("renders the map image", () => {
    cy.get('img[alt="map"]').should("be.visible");
  });

  it("renders both contact blocks", () => {
    cy.contains("WARM HEART SHOP").should("be.visible");
    cy.contains("WARM HEART OFFICE").should("be.visible");
  });

  it("renders contact information", () => {
    cy.contains("+44 330 321 8754").should("be.visible");
    cy.contains("2A Craven Street, Northampton").should("be.visible");
    cy.contains("warmheart.shop@gmail.com").should("be.visible");

    cy.contains("+44 330 456 1425").should("be.visible");
    cy.contains("70 Edith Street, Northampton").should("be.visible");
    cy.contains("warmheart.office@gmail.com").should("be.visible");
  });
});
