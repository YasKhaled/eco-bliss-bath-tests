const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:4200',
    env: {
      apiBase: 'http://localhost:8081',
      username: 'test2@test.fr',
      password: 'testtest',
      productOkId: 5,
      productOosId: 4,
    },
  },
})
