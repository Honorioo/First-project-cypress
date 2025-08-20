import { faker } from "@faker-js/faker";

const url = "https://gorest.co.in/public/v2/users/";
const key = "53ec74dc90aef836916af1341cd646bd291a7df156b47da7e81a47bc08a4277b";

//Teste a chave de acesso errada
describe("Positive Test Delete User", () => {
    it("Delete User Test", () => {
        cy.request({
            method: "DELETE",
            url: url + 1452,
            headers: {
                Authorization: `Bearer ${key}`,
                "Content-Type": "application/json",
            },
            failOnStatusCode: false,
        }).then((postResponse) => {
            expect(postResponse.status).to.equal(401);
        });
    });
});
