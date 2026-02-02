import { startServer } from "./app";

async function bootstrap() {
  await startServer();
}

bootstrap().catch((err) => {
  console.error("Failed to start application", err);
  process.exit(1);
});
