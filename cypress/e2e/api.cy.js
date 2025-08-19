import { faker, simpleFaker } from "@faker-js/faker";

describe("Teste API", () => {
    it("GET Users ALL", () => {
        cy.request({
        method: "GET",
        url: "https://gorest.co.in/public/v2/users",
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
    });

    it("POST / PUT / DELETE User", () => {
        const name = faker.person.fullName();
        const email = faker.internet.email();
        const gender = 'male';
        const status = 'active';

        cy.createAndDelete(name, email, gender, status);
/*         cy.request({
            method: "POST",
            url: "https://gorest.co.in/public/v2/users",
            headers: {
                Authorization:
                "Bearer 53ec74dc90aef836916af1341cd646bd291a7df156b47da7e81a47bc08a3160b",
                "Content-Type": "application/json",
            },
            body: {
                name: faker.person.fullName(),
                email: faker.internet.email(),
                gender: "male",
                status: "active",
            },
            }).then((postResponse) => {
                expect(postResponse.status).to.equal(201);
                cy.log(postResponse.body);
                cy.log(postResponse.body.id);
                let userID = postResponse.body.id;
                cy.request({
                    method: "PUT",
                    url: `https://gorest.co.in/public/v2/users/${userID}`,
                    headers: {
                        Authorization:
                            "Bearer 53ec74dc90aef836916af1341cd646bd291a7df156b47da7e81a47bc08a3160b",
                            "Content-Type": "application/json",
                    },
                    body: {
                    name: faker.person.fullName(),
                    email: faker.internet.email(),
                    gender: "male",
                    status: "active",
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
            }); */
    });
});
