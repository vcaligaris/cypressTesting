describe("JSONPlaceholder API Tests", () => {

    // GET todos los posts
    it("GET /posts", () => {
        cy.request("/posts").then((res) => {
            expect(res.status).to.eq(200);
            expect(res.body).to.be.an("array");
            expect(res.body.length).to.be.greaterThan(0);
        });
    });

    // GET post por id
    it("GET /posts/1", () => {
        cy.request("/posts/1").then((res) => {
            expect(res.status).to.eq(200);
            expect(res.body).to.have.property("id", 1);
            expect(res.body).to.have.property("title");
        });
    });

    // POST crear un nuevo post
    it("POST /posts", () => {
        cy.request("POST", "/posts", {
            title: "Mi nuevo post",
            body: "Contenido de prueba",
            userId: 1
        }).then((res) => {
            expect(res.status).to.eq(201);
            expect(res.body).to.have.property("id");
        });


        //Reutilizando en /support/commands.js
        cy.createPost("Titulo", "Contenido").then((res) => {
            expect(res.status).to.eq(201);
        });

    });

    // PUT actualizar un post
    it("PUT /posts/1", () => {
        cy.request("PUT", "/posts/1", {
            title: "Post actualizado",
            body: "Contenido actualizado",
            userId: 1
        }).then((res) => {
            expect(res.status).to.eq(200);
            expect(res.body.title).to.eq("Post actualizado");
        });
    });

    // DELETE un post
    it("DELETE /posts/1", () => {
        cy.request("DELETE", "/posts/1").then((res) => {
            expect(res.status).to.eq(200);
        });
    });
});
