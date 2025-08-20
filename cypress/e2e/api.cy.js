import { faker } from "@faker-js/faker";
describe("Teste API", () => {
    const name = faker.person.fullName();
    const email = faker.internet.email();
    const gender = faker.person.sexType();
    const status = "active";

    it("GET Users ALL", () => {
        cy.searchUser();
    });

    it("POST / PUT / GET ID /  DELETE", () => {
        cy.createUser(name, email, gender, status);
        
        cy.get("@createdUserId").then((userId) => {
            cy.refrechUser(userId, name, email, gender, status);
            cy.searchID(userId);
            cy.deleteUser(userId);
        });
    });
});
