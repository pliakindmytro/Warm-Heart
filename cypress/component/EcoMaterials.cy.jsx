import EcoMaterials from "../../src/components/EcoMaterials/EcoMaterials";

describe("EcoMaterials", () => {
  beforeEach(() => {
    cy.mount(<EcoMaterials />);
  });

  it("renders the eco-friendly image", () => {
    cy.get('img[alt="eco-friendly"]').should("be.visible");
  });

  it("renders the title", () => {
    cy.contains("h2", "We use eco-friendly materials").should("be.visible");
  });

  it("renders the description", () => {
    cy.contains("We always care about the environment.").should("be.visible");
    cy.contains("home even more cozy.").should("be.visible");
  });
});
