/// <reference types="cypress" />

describe('Automation Practice Form - DemoQA', () => {
    beforeEach(() => {
        cy.visit('https://demoqa.com/automation-practice-form');
    });

    it('Debería llenar y enviar el formulario correctamente', () => {
        // Nombre y apellido
        cy.get("#firstName").type("Juan");
        cy.get("#lastName").type("Pérez");

        // Email
        cy.get("#userEmail").type("juan.perez@example.com");

        // Seleccionar género (radio button)
        cy.get("input[name='gender'][value='Male']").check({ force: true });

        // Número de celular
        cy.get("#userNumber").type("0981234567");

        // Fecha de nacimiento: abrimos el date picker
        cy.get("#dateOfBirthInput").click();
        // Seleccionamos mes y año
        cy.get(".react-datepicker__month-select").select("May");
        cy.get(".react-datepicker__year-select").select("1995");
        // Seleccionamos un día, por ejemplo 15
        cy.get(".react-datepicker__day--015").click();

        // Subjects: escribir y seleccionar
        cy.get("#subjectsInput").type("Maths{enter}");
        cy.get("#subjectsInput").type("English{enter}");

        // Hobbies: checkboxes
        cy.get("label[for='hobbies-checkbox-1']").click(); // Sports
        cy.get("label[for='hobbies-checkbox-3']").click(); // Music

        /*
        // Subir un archivo
        const fileName = "imagen-prueba.png";
        cy.fixture(fileName, "base64").then(fileContent => {
          cy.get("input#uploadPicture").attachFile({
            fileContent,
            fileName,
            mimeType: "image/png"
          });
        });
        */

        // Dirección actual
        cy.get("#currentAddress").type("Asunción, Paraguay");

        // Seleccionar estado y ciudad
        cy.get("#state").click().get(".css-26l3qy-menu").contains("NCR").click();
        cy.get("#city").click().get(".css-26l3qy-menu").contains("Delhi").click();

        // Enviar
        cy.get("#submit").click();

        // Validaciones: que aparezca el modal con la información
        cy.get(".modal-content").should("be.visible");
        cy.get(".modal-body").should("contain", "Juan Pérez");
        cy.get(".modal-body").should("contain", "0981234567");
        cy.get(".modal-body").should("contain", "Asunción, Paraguay");

        // Cerrar modal
        cy.get("#closeLargeModal").click({ force : true });
    });
});
