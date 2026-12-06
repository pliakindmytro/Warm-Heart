import { useState } from "react";

import Counter from "../../src/components/Counter/Counter";

function CounterWrapper({ initialCount = 1 }) {
  const [count, setCount] = useState(initialCount);

  return <Counter count={count} setCount={setCount} />;
}

describe("Counter component", () => {
  const mountComponent = (initialCount = 1) => {
    cy.mount(<CounterWrapper initialCount={initialCount} />);
  };

  it("renders initial count", () => {
    mountComponent(3);

    cy.contains("3").should("be.visible");
  });

  it("increases count", () => {
    mountComponent(1);

    cy.get("button").last().click();

    cy.contains("2").should("be.visible");
  });

  it("decreases count", () => {
    mountComponent(3);

    cy.get("button").first().click();

    cy.contains("2").should("be.visible");
  });

  it("does not decrease count below 1", () => {});

  it("dispatches increase action", () => {});

  it("dispatches decrease action", () => {});
});
