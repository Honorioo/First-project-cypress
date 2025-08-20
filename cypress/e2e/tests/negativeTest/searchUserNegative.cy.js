const url = "https://gorest.co.in/public/v2/users/"
const key = "53ec74dc90aef836916af1341cd646bd291a7df156b47da7e81a47bc08a5680b"

//Teste negativo passando a key errada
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