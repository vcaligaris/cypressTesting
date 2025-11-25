/// <reference types="cypress" />

describe("Modal Dialogs - DemoQA", () => {
    beforeEach(() => {
        cy.visit("https://demoqa.com/modal-dialogs");
    });

    it("Abrir y cerrar el Small Modal", () => {
        // Abrir modal
        cy.get("#showSmallModal").click();

        // Validar contenido
        cy.get(".modal-content").should("be.visible");
        cy.get("#example-modal-sizes-title-sm")
            .should("be.visible")
            .should("have.text", "Small Modal");

        cy.get(".modal-body").should("contain", "This is a small modal");

        // Cerrar modal
        cy.get("#closeSmallModal").click();

        // Validar que no esté visible
        cy.get(".modal-content").should("not.exist");
    });

    it("Abrir y cerrar el Large Modal", () => {
        // Abrir modal
        cy.get("#showLargeModal").click();

        // Validar contenido
        cy.get(".modal-content").should("be.visible");
        cy.get("#example-modal-sizes-title-lg")
            .should("be.visible")
            .should("have.text", "Large Modal");

        cy.get(".modal-body").should("contain", "Lorem Ipsum");

        // Cerrar modal
        cy.get("#closeLargeModal").click();

        // Validar cierre
        cy.get(".modal-content").should("not.exist");
    });
});
