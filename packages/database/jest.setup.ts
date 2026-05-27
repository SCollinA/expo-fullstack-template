jest.mock("pg", () => {
  const createMockPool = (): {
    query: jest.Mock
    connect: jest.Mock
    end: jest.Mock
  } => ({
    query: jest.fn(),
    connect: jest.fn(),
    end: jest.fn(),
  })

  return {
    Pool: jest.fn(createMockPool),
  }
})
