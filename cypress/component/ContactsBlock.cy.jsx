import ContactsBlock from "../../src/components/ContactsBlock/ContactsBlock";

describe("ContactsBlock", () => {
  const props = {
    title: "WARM HEART SHOP",
    phoneNumber: "+44 330 321 8754",
    address: "2A Craven Street, Northampton",
    email: "warmheart.shop@gmail.com",
  };

  beforeEach(() => {
    cy.mount(<ContactsBlock {...props} />);
  });

  it("renders the title", () => {
    cy.contains("h2", props.title).should("be.visible");
  });

  it("renders the phone number", () => {
    cy.contains("Phone number:").should("be.visible");
    cy.contains("strong", props.phoneNumber).should("be.visible");
  });

  it("renders the address", () => {
    cy.contains("Address:").should("be.visible");
    cy.contains("strong", props.address).should("be.visible");
  });

  it("renders the email", () => {
    cy.contains("Email:").should("be.visible");
    cy.contains("strong", props.email).should("be.visible");
  });
});
