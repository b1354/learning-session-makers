import UseCount from "../../practice/tools/hooks/UseCount"

describe('UseCount test', () => {
    test('Test UseCount to add 1 + 2 = 3', () => {
        expect(UseCount(1, 2)).toBe(3)
    })
})