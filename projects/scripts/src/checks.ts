const command = process.argv[2] ?? "help"
const messages = new Map<string, string>([
  ["imports", "Import check placeholder completed."],
  ["index", "Index generation placeholder completed."],
  ["versions", "Version check placeholder completed."],
])
console.log(
  messages.get(command) ?? "Available checks: imports, index, versions",
)
