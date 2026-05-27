/**
 * Custom ESLint rule to enforce named imports for zod
 * Prevents: import z from "zod"
 * Enforces: import { z } from "zod"
 * With auto-fix support
 */
export default {
  meta: {
    type: "problem",
    docs: {
      description: "Enforce named imports for zod instead of default imports",
      category: "Imports",
      recommended: true,
    },
    fixable: "code",
    messages: {
      useNamedImport:
        'Use named import: import { z } from "zod" instead of default import',
    },
  },

  create(context) {
    return {
      ImportDeclaration(node) {
        const source = node.source.value

        if (source !== "zod") {
          return
        }

        // Check if this is a default import
        const defaultSpecifier = node.specifiers.find(
          spec => spec.type === "ImportDefaultSpecifier",
        )

        if (!defaultSpecifier) {
          return
        }

        context.report({
          node,
          messageId: "useNamedImport",
          fix(fixer) {
            const localName = defaultSpecifier.local.name
            const sourceCode = context.sourceCode

            // Get the full import statement text
            const fullText = sourceCode.getText(node)

            // Check if there are other named imports (e.g., "import z, { other } from")
            const hasNamedImports = node.specifiers.some(
              spec => spec.type === "ImportSpecifier",
            )

            let newText
            if (hasNamedImports) {
              // "import z, { other } from" -> "import { z, other } from"
              newText = fullText.replace(
                new RegExp(String.raw`import\s+${localName}\s*,\s*{`),
                "import { " + localName + ",",
              )
            } else {
              // "import z from" -> "import { z } from"
              newText = fullText.replace(
                new RegExp(String.raw`import\s+${localName}\s+from`),
                `import { ${localName} } from`,
              )
            }

            return fixer.replaceText(node, newText)
          },
        })
      },
    }
  },
}
