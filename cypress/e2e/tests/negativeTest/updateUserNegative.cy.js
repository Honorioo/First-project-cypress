const url = "https://gorest.co.in/public/v2/users/"
const key = "98b1d0d534625e460d1a84dd925c0494e07006cc37816c3534d05f2aa5e54f9b"

//Teste negativo passando os dados do update errado
describe("Negative Test Update User", () => {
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