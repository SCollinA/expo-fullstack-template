// Shared Node Jest setup with safe template mocks.
let currentMockUuidIndex = 0
export const resetMockUuidIndex = (): void => {
  currentMockUuidIndex = 0
}
export const MOCK_UUIDS = [
  "00000000-0000-0000-0000-000000000001",
  "00000000-0000-0000-0000-000000000002",
  "00000000-0000-0000-0000-000000000003",
]
jest.mock("node:crypto", () => ({
  ...jest.requireActual("node:crypto"),
  randomUUID: jest.fn(() => {
    const uuid = MOCK_UUIDS[currentMockUuidIndex]
    currentMockUuidIndex = (currentMockUuidIndex + 1) % MOCK_UUIDS.length
    return uuid
  }),
}))
