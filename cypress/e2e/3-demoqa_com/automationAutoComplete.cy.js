/// <reference types="cypress" />

describe("Auto Complete - DemoQA", () => {

    beforeEach(() => {
        cy.visit("https://demoqa.com/auto-complete");
    });

    it("Seleccionar múltiples colores en el Multiple Input", () => {
        const colors = ["Red", "Green", "Blue"];

        colors.forEach(color => {
            cy.get("#autoCompleteMultipleInput")
                .type(color.substring(0, 2));     // escribe parte del texto
            cy.contains("div", color).click();   // selecciona color exacto
        });

        // Validar que aparezcan los 3 chips
        colors.forEach(color => {
            cy.get(".css-12jo7m5").should("contain", color);
        });
    });

    it("Eliminar un color del Multiple Input", () => {
        // Agrega dos colores
        cy.get("#autoCompleteMultipleInput").type("Re");
        cy.contains("div", "Red").click();

        cy.get("#autoCompleteMultipleInput").type("Gr");
        cy.contains("div", "Green").click();

        // Eliminar uno
        cy.get(".css-xb97g8")         // botón X del chip
            .first()
            .click();

        // Validar que solo quede Green
        cy.get(".css-12jo7m5").should("contain", "Green");
        cy.get(".css-12jo7m5").should("not.contain", "Red");
    });

    it("Seleccionar un color en el Single Input", () => {
        cy.get("#autoCompleteSingleInput").type("Pur");
        cy.contains("div", "Purple").click();

        // Validar valor dentro del input
        cy.get(".auto-complete__single-value.css-1uccc91-singleValue").should("contain", "Purple");
    });

});
