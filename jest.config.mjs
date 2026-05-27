const moduleNameMapper = {
  "^@acme/cache$": "<rootDir>/packages/cache/src/index.ts",
  "^@acme/components$": "<rootDir>/packages/components/src/index.ts",
  "^@acme/database$": "<rootDir>/packages/database/src/index.ts",
  "^@acme/jobs$": "<rootDir>/packages/jobs/src/index.ts",
  "^@acme/types$": "<rootDir>/packages/types/src/index.ts",
  "^@acme/utils$": "<rootDir>/packages/utils/src/index.ts",
  "^(\\.{1,2}/.*)\\.js$": "$1",
}

export default {
  projects: [
    {
      displayName: "api",
      preset: "ts-jest",
      testEnvironment: "node",
      setupFiles: [
        "<rootDir>/jest.setup.node.ts",
        "<rootDir>/projects/api/jest.setup.ts",
      ],
      transform: {
        "^.+\\.ts$": ["ts-jest", { tsconfig: "tsconfig.jest.json" }],
      },
      testMatch: ["<rootDir>/projects/api/**/*.test.ts"],
      moduleNameMapper,
    },
    {
      displayName: "node",
      preset: "ts-jest",
      testEnvironment: "node",
      setupFiles: [
        "<rootDir>/jest.setup.node.ts",
        "<rootDir>/packages/database/jest.setup.ts",
      ],
      transform: {
        "^.+\\.ts$": ["ts-jest", { tsconfig: "tsconfig.jest.json" }],
      },
      testMatch: [
        "<rootDir>/packages/**/*.test.ts",
        "<rootDir>/projects/worker/**/*.test.ts",
      ],
      moduleNameMapper,
    },
    {
      displayName: "client-react",
      preset: "jest-expo",
      testEnvironment: "jsdom",
      setupFiles: ["<rootDir>/jest.setup.react.ts"],
      setupFilesAfterEnv: ["<rootDir>/projects/client/jest.setup.ts"],
      testMatch: ["<rootDir>/projects/client/**/*.test.{ts,tsx}"],
      moduleNameMapper,
    },
    {
      displayName: "components-react",
      preset: "jest-expo",
      testEnvironment: "jsdom",
      setupFiles: ["<rootDir>/jest.setup.react.ts"],
      testMatch: ["<rootDir>/packages/components/**/*.test.{ts,tsx}"],
      moduleNameMapper,
    },
  ],
}
