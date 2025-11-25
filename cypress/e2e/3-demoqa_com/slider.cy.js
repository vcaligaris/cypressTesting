/// <reference types="cypress" />

describe("Slider - DemoQA", () => {

    beforeEach(() => {
        cy.visit("https://demoqa.com/slider");
    });

    it("Mover el slider a un valor específico (ej: 70)", () => {
        const targetValue = 70;

        cy.get("input[type=range]")
            .invoke("val", targetValue)       // cambia el valor internamente
            .trigger("change");               // dispara el evento

        cy.get("#sliderValue").should("have.value", `${targetValue}`);
    });

    it("Mover slider usando flechas del teclado", () => {
        cy.get("input[type=range]")
            .focus()
            .type("{rightarrow}{rightarrow}{rightarrow}");

        // El valor original es 25 → con 3 flechas queda en 28
        cy.get("#sliderValue").should("have.value", "28");
    });

    it("Mover el slider al mínimo (0)", () => {
        cy.get("input[type=range]")
            .invoke("val", 0)
            .trigger("change");

        cy.get("#sliderValue").should("have.value", "0");
    });

    it("Mover el slider al máximo (100)", () => {
        cy.get("input[type=range]")
            .invoke("val", 100)
            .trigger("change");

        cy.get("#sliderValue").should("have.value", "100");
    });

});
