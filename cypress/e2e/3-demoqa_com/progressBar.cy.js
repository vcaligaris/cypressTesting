/// <reference types="cypress" />

describe("Progress Bar - DemoQA", () => {

  beforeEach(() => {
    cy.visit("https://demoqa.com/progress-bar");
  });

  it("Iniciar y detener cuando llegue al 50%", () => {
    cy.get("#startStopButton").click(); // Inicia

    // Esperar hasta que llegue a 50% o más
    cy.get("#progressBar", { timeout: 15000 }).should(($bar) => {
      const value = parseInt($bar.attr("aria-valuenow"));
      expect(value).to.be.at.least(50);
    });

    cy.get("#startStopButton").click(); // Detener

    // Validar que el número no sigue cambiando
    cy.get("#progressBar").invoke("attr", "aria-valuenow").then((value1) => {
      cy.wait(500);
      cy.get("#progressBar")
        .invoke("attr", "aria-valuenow")
        .should((value2) => {
          expect(value2).to.equal(value1); // Se detuvo correctamente
        });
    });
  });

  it("Dejar que llegue al 100% y validar el texto 'Reset'", () => {
    cy.get("#startStopButton").click(); // Start

    cy.get("#progressBar", { timeout: 15000 }).should("have.attr", "aria-valuenow", "100");

    // El botón debe cambiar a "Reset"
    cy.get("#resetButton").should("be.visible").should("contain", "Reset");
  });

  it("Reiniciar el progress bar y validar que vuelva a 0%", () => {
    cy.get("#startStopButton").click(); // Start

    // Esperar a 100%
    cy.get("#progressBar", { timeout: 15000 }).should("have.attr", "aria-valuenow", "100");

    // Reset
    cy.get("#resetButton").click();

    // Validar reinicio a 0
    cy.get("#progressBar").should("have.attr", "aria-valuenow", "0");
  });

});
