import Arrow from "../../src/components/ArrowsNavigate/Arrow";

describe("Arrow component", () => {
  it("renders button", () => {
    cy.mount(<Arrow />);

    cy.get("button").should("be.visible");
  });

  it("calls onClick when clicked", () => {
    const onClick = cy.spy().as("onClick");

    cy.mount(<Arrow onClick={onClick} />);

    cy.get("button").click();

    cy.get("@onClick").should("have.been.calledOnce");
  });

  it("applies custom className", () => {
    cy.mount(<Arrow className="custom-arrow" />);

    cy.get("button").should("have.class", "custom-arrow");
  });
});
