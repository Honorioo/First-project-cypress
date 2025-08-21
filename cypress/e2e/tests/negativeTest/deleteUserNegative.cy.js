const url = "https://gorest.co.in/public/v2/users/";
const key = "98b1d0d534625e460d1a84dd925c0494e07006cc37816c3534d05f2aa5e54f9b"

//Teste a chave de acesso errada
describe("Negative Test Delete User", () => {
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
