import { CorsOptions } from "cors";

const frontend_url = process.env.FRONTEND_URL;

export const corsConfig: CorsOptions = {
  origin: function (origin, callback) {
    console.log(origin);
    if (origin === frontend_url) {
      callback(null, true);
    } else {
      callback(new Error("Error de CORS"));
    }
  },
};
