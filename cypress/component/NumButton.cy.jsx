import NumButton from "../../src/components/NumButton/NumButton";

describe("NumButton", () => {
  it("renders the correct number", () => {
    cy.mount(<NumButton num={3} />);

    cy.contains("3").should("be.visible");
  });

  it("applies the active class when active is true", () => {
    cy.mount(<NumButton num={3} active />);

    cy.contains("3").should("have.attr", "class").and("include", "active");
  });

  it("does not apply the active class by default", () => {
    cy.mount(<NumButton num={3} />);

    cy.contains("3").should("not.have.class", "active");
  });

  it("calls onClick when clicked", () => {
    const onClick = cy.stub().as("onClick");

    cy.mount(<NumButton num={3} onClick={onClick} />);

    cy.contains("3").click();

    cy.get("@onClick").should("have.been.calledOnce");
  });
});
