import { faker } from "@faker-js/faker";

const url = "https://gorest.co.in/public/v2/users/"
const key = "98b1d0d534625e460d1a84dd925c0494e07006cc37816c3534d05f2aa5e54f9b"

const name = faker.person.fullName();
const email = faker.internet.email();
const gender = faker.person.sexType();
const status = "active";


describe("Positive Test GET ID User", () => {
    it('GET ID User', () => {
        cy.createUser(name, email, gender, status)

        cy.get("@createdUserId").then((userId) => {
            cy.request({
                method: "GET",
                url: url + userId,
                headers: {
                    Authorization:
                        `Bearer ${key}`,
                    "Content-Type": "application/json",
                },
            }).then((getIdResponse) => {
                expect(getIdResponse.status).to.equal(200);
                cy.log(getIdResponse.body);
                expect(getIdResponse.body).to.have.property('id');
                expect(getIdResponse.body).to.have.property('name');
                expect(getIdResponse.body).to.have.property('email');
                expect(getIdResponse.body).to.have.property('gender');
                expect(getIdResponse.body).to.have.property('status');

                cy.deleteUser(userId)

            });
        });

    })
})