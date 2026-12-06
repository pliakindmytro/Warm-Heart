import Filters from "../../src/components/Filters/Filters";

describe("Filters", () => {
  let handleUpdateFilters;

  beforeEach(() => {
    handleUpdateFilters = cy.stub().as("handleUpdateFilters");

    cy.mount(<Filters length={12} handleUpdateFilters={handleUpdateFilters} />);
  });

  it("renders the filter title", () => {
    cy.contains("Filter").should("be.visible");
  });

  it("renders the correct number of products", () => {
    cy.contains("12 products").should("be.visible");
  });

  it("renders all four filter selects", () => {
    cy.get("select").should("have.length", 4);
  });

  it("renders filter options", () => {
    cy.get("select").eq(0).contains("110x170");
    cy.get("select").eq(1).contains("beige");
    cy.get("select").eq(2).contains("cotton");
    cy.get("select").eq(3).contains("€85");
  });

  it("calls handleUpdateFilters with the correct filter and value", () => {
    cy.get("select").first().select("110x170", { force: true });

    cy.get("@handleUpdateFilters").should("have.been.calledOnceWith", "size", "110x170");
  });
});
