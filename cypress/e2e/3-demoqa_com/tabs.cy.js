/// <reference types="cypress" />

describe("Tabs - DemoQA", () => {

    beforeEach(() => {
        cy.visit("https://demoqa.com/tabs");
    });

    it("Validar tab por defecto (What)", () => {
        cy.get("#demo-tab-what").should("have.class", "active");
        cy.get("#demo-tabpane-what")
            .should("be.visible")
            .should("contain", "Lorem Ipsum is simply dummy text");
    });

    it("Cambiar al tab 'Origin' y validar contenido", () => {
        cy.get("#demo-tab-origin").click();

        cy.get("#demo-tab-origin").should("have.class", "active");

        cy.get("#demo-tabpane-origin")
            .should("be.visible")
            .should("contain", "Contrary to popular belief");
    });

    it("Cambiar al tab 'Use' y validar contenido", () => {
        cy.get("#demo-tab-use").click();

        cy.get("#demo-tab-use").should("have.class", "active");

        cy.get("#demo-tabpane-use")
            .should("be.visible")
            .should("contain", "It is a long established fact");
    });

    it("Validar que un tab deshabilitado no sea clickeable", () => {
        cy.get("#demo-tab-more")
            .should("have.attr", "aria-disabled", "true")
            .should("have.class", "disabled");

        // Intento de clic → no debe activarse
        cy.get("#demo-tab-more").click({ force: true });
        cy.get("#demo-tab-more").should("not.have.class", "active");
    });

});
