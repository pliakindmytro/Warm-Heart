import Input from "../../src/components/Input/Input";

describe("Input", () => {
  it("renders the input", () => {
    cy.mount(<Input />);

    cy.get("input").should("exist");
  });

  it("renders the correct placeholder", () => {
    cy.mount(<Input placeholder="Enter your email" />);

    cy.get("input").should("have.attr", "placeholder", "Enter your email");
  });

  it("renders an input with text type", () => {
    cy.mount(<Input placeholder="Enter your name" />);

    cy.get("input").should("have.attr", "type", "text");
  });

  it("accepts user input", () => {
    cy.mount(<Input placeholder="Enter your name" />);

    cy.get("input").type("Dmytro").should("have.value", "Dmytro");
  });
});
