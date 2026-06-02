const createApp = require("./app");
const { port } = require("./config");

createApp().listen(port, () => {
  console.log(`Now listening on port ${port}`);
});
