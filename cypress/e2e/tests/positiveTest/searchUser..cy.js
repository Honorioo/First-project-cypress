const url = "https://gorest.co.in/public/v2/users/"
const key = "98b1d0d534625e460d1a84dd925c0494e07006cc37816c3534d05f2aa5e54f9b"

describe('Positive Test Search User', () => {
    it("GET User all", () =>{
        cy.request({
            method: "GET",
            url: url,
            headers: {
                Authorization:
                    `Bearer ${key}`,
                "Content-Type": "application/json",
            },
        }).then((getResponse) => {
            expect(getResponse.status).to.equal(200);
            getResponse.body.forEach((element) => {
                expect(element).to.have.property("id");
                expect(element).to.have.property("name");
                expect(element).to.have.property("email");
                expect(element).to.have.property("gender");
                expect(element).to.have.property("status");
            });
        });
    })
})