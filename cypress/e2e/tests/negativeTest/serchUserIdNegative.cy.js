import { faker } from "@faker-js/faker";

const url = "https://gorest.co.in/public/v2/users/"
const key = "53ec74dc90aef836916af1341cd646bd291a7df156b47da7e81a47bc08a3160b"

const name = faker.person.fullName();
const email = faker.internet.email();
const gender = faker.person.sexType();
const status = "active";

//Teste passando um parâmetro diferente
describe("Positive Test GET ID User", () => {
    it('GET ID User', () => {
        cy.createUser(name, email, gender, status)

        cy.get("@createdUserId").then((userId) => {
            cy.request({
                method: "GET",
                url: url + name,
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