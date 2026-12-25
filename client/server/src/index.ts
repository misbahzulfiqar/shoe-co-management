import { env } from "./config/env";
import { createReadyApp } from "./bootstrap";

async function bootstrap() {
  const app = await createReadyApp();
  app.listen(env.port, () => {
    console.log(`Shoe Co API running on http://localhost:${env.port}`);
  });
}

bootstrap();
