const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    //Url para pruebas de API
    baseUrl: "https://jsonplaceholder.typicode.com", 

    setupNodeEvents(on, config) {
      // implement node event listeners here
    },

    chromeWebSecurity: false,
  },
});
