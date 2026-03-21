import Fastify from "fastify";
import routes from "./app.js";

const app = Fastify({
  //   logger: true,
});

app.register(routes);

app.listen({ port: 3000, host: "0.0.0.0" }, function (err: any, adress: any) {
  if (err) {
    app.log.error(err);
    process.exit(1);
  }
  console.log(`Server listening on ${adress}`);
});
