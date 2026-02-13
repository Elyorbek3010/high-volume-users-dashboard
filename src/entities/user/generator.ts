import { faker } from "@faker-js/faker"
import type { User } from "./types"

export function generateUsers(count: number = 10000): User[] {
    const users: User[] = []

    for (let i = 0; i < count; i++) {
        users.push({
            id: faker.string.uuid(),
            name: faker.person.fullName(),
            email: faker.internet.email(),
            age: faker.number.int({ min: 18, max: 70 }),
            company: faker.company.name(),
        })
    }

    return users
}
