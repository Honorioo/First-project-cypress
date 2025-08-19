// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add("createAndDelete", (name, email, gender, status) => {
    cy.request({
        method: "POST",
        url: "https://gorest.co.in/public/v2/users",
        headers: {
            Authorization:
                "Bearer 53ec74dc90aef836916af1341cd646bd291a7df156b47da7e81a47bc08a3160b",
            "Content-Type": "application/json",
        },
        body: {
            name,
            email,
            gender,
            status,
        },
    }).then((postResponse) => {
        expect(postResponse.status).to.equal(201);
        cy.log(postResponse.body);
        cy.log(postResponse.body.id);
        let userID = postResponse.body.id;
        cy.request({
            method: "GET",
            url: `https://gorest.co.in/public/v2/users/${userID}`,
            headers: {
                Authorization:
                    "Bearer 53ec74dc90aef836916af1341cd646bd291a7df156b47da7e81a47bc08a3160b",
                    "Content-Type": "application/json",
            },
        }).then((getIdResponse) => {
            expect(getIdResponse.status).to.equal(200);
            cy.log(getIdResponse.body);
            cy.request({
                method: "PUT",
                url: `https://gorest.co.in/public/v2/users/${userID}`,
                headers: {
                    Authorization:
                        "Bearer 53ec74dc90aef836916af1341cd646bd291a7df156b47da7e81a47bc08a3160b",
                    "Content-Type": "application/json",
                },
                body: {
                    name,
                    email,
                    gender,
                    status,
                },
            }).then((putResponse) => {
                expect(putResponse.status).to.equal(200);
                cy.log(putResponse.body);
                cy.request({
                    method: "DELETE",
                    url: `https://gorest.co.in/public/v2/users/${userID}`,
                    headers: {
                        Authorization:
                            "Bearer 53ec74dc90aef836916af1341cd646bd291a7df156b47da7e81a47bc08a3160b",
                        "Content-Type": "application/json",
                    },
                }).then((deleteResponse) => {
                    expect(deleteResponse.status).to.equal(204);
                });
            });
        });
    });
});
