import { REDIS_URL } from "../../../config";
import { ReadisCacheProvider } from "./redis.service";

export const redisCacheProvider =new ReadisCacheProvider({
url:REDIS_URL
})