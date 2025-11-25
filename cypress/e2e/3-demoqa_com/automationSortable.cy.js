/// <reference types="cypress" />

describe("Sortable - DemoQA", () => {

    beforeEach(() => {
        cy.visit("https://demoqa.com/sortable");
    });

    /**
     * Función helper para realizar drag and drop
     * usando eventos nativos de mouse.
     */
    const dragAndDrop = (source, target) => {
        cy.get(source)
            .trigger("mousedown", { which: 1, force: true });

        cy.get(target)
            .trigger("mousemove", { force: true })
            .trigger("mouseup", { force: true });
    };

    it("Reordenar elementos de la lista", () => {
        cy.get("#demo-tab-list").click();

        // Guardamos el orden inicial
        cy.get(".vertical-list-container .list-group-item").then(items => {
            const startOrder = [...items].map(i => i.innerText);

            // Mover Item 1 debajo de Item 6
            dragAndDrop(
                ".vertical-list-container .list-group-item:nth-child(1)",
                ".vertical-list-container .list-group-item:nth-child(6)"
            );

            // Validar que el orden cambió
            cy.get(".vertical-list-container .list-group-item").then(newItems => {
                const newOrder = [...newItems].map(i => i.innerText);

                expect(newOrder).to.not.deep.equal(startOrder);
            });
        });
    });

    it("Reordenar elementos del Grid", () => {
        cy.get("#demo-tab-grid").click();

        // Guardamos orden inicial
        cy.get(".create-grid .list-group-item").then(items => {
            const start = [...items].map(i => i.innerText);

            // Mover Item 1 al lugar del Item 5
            dragAndDrop(
                ".create-grid .list-group-item:nth-child(1)",
                ".create-grid .list-group-item:nth-child(5)"
            );

            // Validar cambio
            cy.get(".create-grid .list-group-item").then(newItems => {
                const newOrder = [...newItems].map(i => i.innerText);
                expect(newOrder).to.not.deep.equal(start);
            });
        });
    });

});
