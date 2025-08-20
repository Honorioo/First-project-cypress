import { faker } from "@faker-js/faker";

const url = "https://gorest.co.in/public/v2/users/"
const key = "53ec74dc90aef836916af1341cd646bd291a7df156b47da7e81a47bc08a3160b"

describe("Postive Test Create User",() => {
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
                "name": faker.person.fullName(),
                "email": faker.internet.email(),
                "gender": faker.person.sexType(),
                "status": "active"
            }
        }).then((postResponse) =>{
            expect(postResponse.status).to.equal(201);
            expect(postResponse.body).to.have.property('id');
            expect(postResponse.body).to.have.property('name');
            expect(postResponse.body).to.have.property('email');
            expect(postResponse.body).to.have.property('gender');
            expect(postResponse.body).to.have.property('status');

            let userId = postResponse.body.id

            cy.deleteUser(userId)
            
        })
    })
})