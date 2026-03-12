import {connect} from "./config/db.js";
import Koa from "koa"

import {initRouter} from "./router/index.js";
import bodyParser from "koa-bodyparser";

import cors from "@koa/cors";

const app = new Koa()

app.use(bodyParser());
app.use(cors());
app.use(initRouter());

connect()
 .then(() => {
        app.listen(3001, () => {
            console.log("Server is running on http://localhost:3001")
        })
    }).catch((err) => {
        console.log("Failed to start", err.message);
    process.exit(1);
});