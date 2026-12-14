
const { faker } = require("@faker-js/faker");

function generateUserData() {

    const birthDate = faker.date.birthdate({
        min: 25,
        max: 50,
        mode: "age"
    });

    const formattedBirthDate =
        String(birthDate.getMonth() + 1).padStart(2, "0") + "/" +
        String(birthDate.getDate()).padStart(2, "0") + "/" +
        birthDate.getFullYear();

    return {
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        email: `test-${faker.string.uuid()}@example.com`,
        birthDate: formattedBirthDate,
        password: faker.string.alphanumeric(10) + "Aa1!",
        company: faker.company.name(),
        address: faker.location.streetAddress(),
        address2: faker.location.secondaryAddress(),
        postcode: "75001",
        city: "Paris",
        country: "France",
        phone: faker.string.numeric(10),
        vatNumber: "FR" + faker.string.numeric(11)
    };
}

module.exports = generateUserData;
