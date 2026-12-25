import express, {Request, Response, NextFunction} from "express";
import config from "config";
import db from "../config/db";
import router from "./router";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({limit:"64kb"}));
  app.use("/api/",router);
  app.use((err:{status?:number}, _req:Request,res:Response,_next:NextFunction) => {
    if(err.status===413) return res.status(413).json({error:"Corpo muito grande"});
    if(err.status===400) return res.status(400).json({error:"Corpo inválido"});
    return res.status(500).json({error:"Falha interna"});
  });
  return app;
}
if(require.main===module) {
  require("dotenv").config();
  const port = Number(process.env.PORT || config.get<number>("port"));
  db().then(() => {
    createApp().listen(port, process.env.HOST || "127.0.0.1", () => console.log("API iniciada"));
  }).catch(() => {
    console.error("Falha ao iniciar: verifique MONGODB_URI");
    process.exitCode=1;
  });
}
