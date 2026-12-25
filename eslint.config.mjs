import { dirname } from "path"
import { fileURLToPath } from "url"
import { FlatCompat } from "@eslint/eslintrc"

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const compat = new FlatCompat({
    baseDirectory: __dirname,
})

const eslintConfig = [
    ...compat.extends("next/core-web-vitals", "next/typescript"),
    {
        // Plain browser code with short one-line conditions
        files: ["homepage/**/*.js", "board/**/*.js"],
        rules: { "@typescript-eslint/no-unused-expressions": "off" },
    },
]

export default eslintConfig
