import { faker, simpleFaker } from "@faker-js/faker";

describe("Teste API", () => {
    it("GET Users ALL", () => {
        cy.request({
        method: "GET",
        url: "https://gorest.co.in/public/v2/users",
        }).then((getResponse) => {
        expect(getResponse.status).to.equal(200);
        cy.log(getResponse);
        getResponse.body.forEach((element) => {
            expect(element).to.have.property("id");
            expect(element).to.have.property("name");
            expect(element).to.have.property("email");
            expect(element).to.have.property("gender");
            expect(element).to.have.property("status");
        });
        });
    });

    it("POST / PUT / DELETE User", () => {
        const name = faker.person.fullName();
        const email = faker.internet.email();
        const gender = 'male';
        const status = 'active';

        cy.createAndDelete(name, email, gender, status);
    });
});
