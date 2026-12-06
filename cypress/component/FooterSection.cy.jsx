import FooterSection from "../../src/components/FooterSection/FooterSection";

describe("FooterSection", () => {
  beforeEach(() => {
    cy.viewport(375, 812);
  });

  it("renders the title", () => {
    cy.mount(<FooterSection title="Information" />);

    cy.contains("Information").should("be.visible");
  });

  it("is collapsed by default on mobile", () => {
    cy.mount(
      <FooterSection title="Information">
        <a href="/about">About us</a>
      </FooterSection>,
    );

    cy.contains("About us").should("not.exist");
  });

  it("renders expanded content when expanded is true", () => {
    cy.mount(
      <FooterSection title="Information" expanded>
        <a href="/about">About us</a>
      </FooterSection>,
    );

    cy.contains("About us").should("be.visible");
  });

  it("expands when clicking the title on mobile", () => {
    cy.mount(
      <FooterSection title="Information">
        <a href="/about">About us</a>
      </FooterSection>,
    );

    cy.contains("Information").click();

    cy.contains("About us").should("be.visible");
  });

  it("collapses when clicking the title again on mobile", () => {
    cy.mount(
      <FooterSection title="Information" expanded>
        <a href="/about">About us</a>
      </FooterSection>,
    );

    cy.contains("Information").click();

    cy.contains("About us").should("not.exist");
  });

  it("always renders content on desktop", () => {
    cy.viewport(1280, 720);

    cy.mount(
      <FooterSection title="Information">
        <a href="/about">About us</a>
      </FooterSection>,
    );

    cy.contains("About us").should("be.visible");
  });

  it("does not collapse content when clicking on desktop", () => {
    cy.viewport(1280, 720);

    cy.mount(
      <FooterSection title="Information">
        <a href="/about">About us</a>
      </FooterSection>,
    );

    cy.contains("Information").click();

    cy.contains("About us").should("be.visible");
  });
});
