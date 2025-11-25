/// <reference types="cypress" />

describe("Web Tables - DemoQA", () => {
    beforeEach(() => {
        cy.visit("https://demoqa.com/webtables");
    });

    it("Agregar un nuevo registro", () => {
        cy.get("#addNewRecordButton").click();

        cy.get("#firstName").type("Carlos");
        cy.get("#lastName").type("Martínez");
        cy.get("#userEmail").type("carlos.martinez@example.com");
        cy.get("#age").type("33");
        cy.get("#salary").type("5000");
        cy.get("#department").type("Development");

        cy.get("#submit").click();

        // Validar que aparece en la tabla
        cy.get(".rt-table").should("contain", "Carlos");
        cy.get(".rt-table").should("contain", "Martínez");
    });

    it("Buscar un registro existente", () => {
        cy.get("#searchBox").type("Alden");

        cy.get(".rt-table").should("contain", "Alden");
        cy.get(".rt-table").should("not.contain", "Cierra");
    });

    it("Editar un registro", () => {
        // Editar al primer elemento: botón con id dinámico
        cy.get("#edit-record-1").click();

        // Limpiar y cambiar edad
        cy.get("#age").clear().type("45");
        cy.get("#salary").clear().type("8500");
        cy.get("#submit").click();

        // Validar cambios
        cy.get(".rt-tbody")
            .contains("Cierra")
            .parent() // row
            .within(() => {
                cy.contains("45");
                cy.contains("8500");
            });
    });

    it("Eliminar un registro", () => {
        cy.get("#delete-record-2").click(); // elimina “Alden”

        cy.get(".rt-table").should("not.contain", "Alden");
    });

});
