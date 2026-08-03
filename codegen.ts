
import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  overwrite: true,
  schema: "http://localhost:3000/graphql",
  documents: ["src/**/*.{ts,jsx}"],
  generates: {
    "./src/__generated__/": {
      preset: "client",
      plugins: [],
      config: {
        useTypeImports: true
      },
      presetConfig: {
        gqlTagName: "gql",
      }
    },
    "./graphql.schema.json": {
      plugins: ["introspection"]
    }
  }
};

export default config;
