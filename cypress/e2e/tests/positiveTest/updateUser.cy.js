import { faker } from "@faker-js/faker";

const url = "https://gorest.co.in/public/v2/users/"
const key = "98b1d0d534625e460d1a84dd925c0494e07006cc37816c3534d05f2aa5e54f9b"

const name = faker.person.fullName();
const email = faker.internet.email();
const gender = faker.person.sexType();
const status = "active";


describe("Positive Test Update User", () => {
    it('Test Update User', () => {
        cy.createUser(name, email, gender, status)

        cy.get("@createdUserId").then((userId) => {
            cy.request({
                method: "PUT",
                url: url + userId,
                headers: {
                    Authorization:
                        `Bearer ${key}`,
                    "Content-Type": "application/json",
                },
                body: {
                    "name": faker.person.fullName(),
                    "email": faker.internet.email(),
                    "gender": faker.person.sexType(),
                    "status": "active"
                }
            }).then((postResponse) => {
                expect(postResponse.status).to.equal(200);
                expect(postResponse.body).to.have.property('id');
                expect(postResponse.body).to.have.property('name');
                expect(postResponse.body).to.have.property('email');
                expect(postResponse.body).to.have.property('gender');
                expect(postResponse.body).to.have.property('status');

                cy.deleteUser(userId)
            })
        });

    })
})