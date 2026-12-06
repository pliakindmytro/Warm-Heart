import FiltersBlock from "../../src/components/FiltersBlock/FiltersBlock";

describe("FiltersBlock", () => {
  const filter = "beige";
  let onClick;

  beforeEach(() => {
    onClick = cy.stub().as("onClick");

    cy.mount(<FiltersBlock filter={filter} onClick={onClick} />);
  });

  it("renders the filter value", () => {
    cy.contains(filter).should("be.visible");
  });

  it("renders the button", () => {
    cy.get("button").should("be.visible");
  });

  it("calls onClick with the filter value when the button is clicked", () => {
    cy.get("button").click();

    cy.get("@onClick").should("have.been.calledOnceWith", filter);
  });
});
