const url = "https://gorest.co.in/public/v2/users/"
const key = "53ec74dc90aef836916af1341cd646bd291a7df156b47da7e81a47bc08a3160b"

//Teste negativo passando os dados do body errado
describe("Negative Test Create User",() => {
    it("Create User", () => {
        cy.request({
            method: "POST",
            url: url,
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
        }).then((postResponse) =>{
            expect(postResponse.status).to.equal(422);            
        })
    })
})