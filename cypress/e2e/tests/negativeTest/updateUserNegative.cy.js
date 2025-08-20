import { faker } from "@faker-js/faker";

const url = "https://gorest.co.in/public/v2/users/"
const key = "53ec74dc90aef836916af1341cd646bd291a7df156b47da7e81a47bc08a3160b"

//Teste negativo passando os dados do update errado
describe("Positive Test Update User", () => {
    it('Test Update User', () => {
        cy.request({
            method: "PUT",
            url: url + 1452,
            headers: {
                Authorization:
                    `Bearer ${key}`,
                "Content-Type": "application/json",
            },
            body: {
                "name": 20,
                "email": "Teste.com.falho",
                "gender": "men",
                "status": "activre"
            },
            failOnStatusCode: false
        }).then((postResponse) => {
            expect(postResponse.status).to.equal(404);
        })
    });

})