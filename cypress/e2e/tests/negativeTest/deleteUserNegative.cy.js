import { faker } from "@faker-js/faker";

const url = "https://gorest.co.in/public/v2/users/"
const key = "53ec74dc90aef836916af1341cd646bd291a7df156b47da7e81a47bc08a4277b"

const name = faker.person.fullName();
const email = faker.internet.email();
const gender = faker.person.sexType();
const status = "active";

//Teste a chave de acesso errada
describe("Positive Test Update User", () => {
    it('Teste', () => {
        cy.createUser(name, email, gender, status)

        cy.get("@createdUserId").then((userId) => {
            cy.request({
                method: "DELETE",
                url: url + userId,
                headers: {
                    Authorization:
                        `Bearer ${key}`,
                    "Content-Type": "application/json",
                }
            }).then((postResponse) => {
                expect(postResponse.status).to.equal(204);
            })
        });

    })
})