describe('DemoQA - Selectable', () => {

    beforeEach(() => {
        cy.visit('https://demoqa.com/selectable');
    });

    it('Seleccionar elementos de la lista (List)', () => {
        // Cambiar a la pestaña List (por defecto)
        cy.contains('List').click();

        // Seleccionar "Cras justo odio"
        cy.contains('.list-group-item', 'Cras justo odio')
            .click()
            .should('have.class', 'active');

        // Seleccionar "Dapibus ac facilisis in"
        cy.contains('.list-group-item', 'Dapibus ac facilisis in')
            .click()
            .should('have.class', 'active');

        // Validar que hay 2 seleccionados
        cy.get('.list-group-item.active').should('have.length', 2);
    });

    it('Seleccionar elementos de la cuadrícula (Grid)', () => {
        // Cambiar a Grid
        cy.contains('Grid').click();

        // Seleccionar varios elementos de la grid
        const elements = ['One', 'Three', 'Seven', 'Nine'];

        elements.forEach((item) => {
            cy.contains('.list-group-item', item)
                .click()
                .should('have.class', 'active');
        });

        // Validar número de seleccionados
        cy.get('.list-group-item.active').should('have.length', elements.length);
    });

});
