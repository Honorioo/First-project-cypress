const url = "https://gorest.co.in/public/v2/users/"
const key = "98b1d0d534625e460d1a84dd925c0494e07006cc37816c3534d05f2aa5e54f9b"

//Teste negativo passando a key errada
describe('Negative Test Search User', () => {
    it("GET User all", () =>{
        cy.request({
            method: "GET",
            url: url,
            headers: {
                Authorization:
                    `Bearer ${key}`,
                "Content-Type": "application/json",
            },
            failOnStatusCode: false
        }).then((getResponse) => {
            expect(getResponse.status).to.equal(401);
        });
    })
})