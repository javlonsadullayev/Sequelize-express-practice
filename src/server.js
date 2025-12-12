const c = require("config");
const express = require("express");
const { dbConnection } = require("./lib/db.connection");
const mainRouter = require("./routes/main.routes");

dbConnection().catch((err) => {
    console.log(err);
    process.exit(1);
})

const app = express();
app.use(express.json());
app.use("/api", mainRouter)

let PORT = c.get("PORT" || 3000);
app.listen(PORT, () => console.log(`Server is running on ${PORT} - port`));
