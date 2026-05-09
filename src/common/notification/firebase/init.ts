import * as fs from "fs";
import { FirebaPushNOtificationProvider } from "./firebase.service";
import path from "path";
const config =
JSON.parse(
    fs.readFileSync(
        path.resolve(
           "./src/config/social-app-80f4b-firebase-adminsdk-fbsvc-8c2522e29d")
        ) as unknown as string)
export const firebaPushNOtificationProvider = new FirebaPushNOtificationProvider (config)