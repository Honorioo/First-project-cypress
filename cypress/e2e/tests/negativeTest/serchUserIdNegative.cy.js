const url = "https://gorest.co.in/public/v2/users/"
const key = "98b1d0d534625e460d1a84dd925c0494e07006cc37816c3534d05f2aa5e54f9b"


//Teste passando um parâmetro diferente
describe("Negative Test GET ID User", () => {
    it('GET ID User', () => {
        cy.request({
            method: "GET",
            url: url + 1452,
            headers: {
                Authorization:
                    `Bearer ${key}`,
                "Content-Type": "application/json",
            },
            failOnStatusCode: false

        }).then((getIdResponse) => {
            expect(getIdResponse.status).to.equal(404);
        });
    });
})