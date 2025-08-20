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

const createBody = (name, email, gender, status) => {
    return {
        name,
        email,
        gender,
        status
    }
}

const url = "https://gorest.co.in/public/v2/users/"
const key = "53ec74dc90aef836916af1341cd646bd291a7df156b47da7e81a47bc08a3160b"

Cypress.Commands.add("searchUser", () => {
    cy.request({
        method: "GET",
        url: url,
    }).then((getResponse) => {
        expect(getResponse.status).to.equal(200);
        cy.log(getResponse);
        getResponse.body.forEach((element) => {
            expect(element).to.have.property("id");
            expect(element).to.have.property("name");
            expect(element).to.have.property("email");
            expect(element).to.have.property("gender");
            expect(element).to.have.property("status");
        });
    });
})

Cypress.Commands.add("createUser", (name, email, gender, status) => {
    cy.request({
        method: "POST",
        url: url,
        headers: {
            Authorization:
                `Bearer ${key}`,
            "Content-Type": "application/json",
        },
        body: createBody(name, email, gender, status)
    }).then((postResponse) => {
        expect(postResponse.status).to.equal(201);
        cy.log(postResponse.body);
        cy.log(postResponse.body.id);
        cy.wrap(postResponse.body.id).as('createdUserId');
    });
});

Cypress.Commands.add("searchID", (id) => {
    cy.request({
        method: "GET",
        url: url + id,
        headers: {
            Authorization:
                `Bearer ${key}`,
            "Content-Type": "application/json",
        },
    }).then((getIdResponse) => {
        expect(getIdResponse.status).to.equal(200);
        cy.log(getIdResponse.body);
    });
});

Cypress.Commands.add("refrechUser", (id, name, email, gender, status) => {
    cy.request({
        method: "PUT",
        url: url + id,
        headers: {
            Authorization:
                `Bearer ${key}`,
            "Content-Type": "application/json",
        },
        body: createBody(name, email, gender, status)
    }).then((putResponse) => {
        expect(putResponse.status).to.equal(200);
        cy.log(putResponse.body);
    });
});

Cypress.Commands.add("deleteUser", (id) => {
    cy.request({
        method: "DELETE",
        url: url + id,
        headers: {
            Authorization:
                `Bearer ${key}`,
            "Content-Type": "application/json",
        },
    }).then((deleteResponse) => {
        expect(deleteResponse.status).to.equal(204);
    });
});
