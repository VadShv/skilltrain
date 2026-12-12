import { buildApp } from './app.ts';
import { loadConfig } from './config.ts';

async function main(): Promise<void> {
  const config = loadConfig();
  const app = await buildApp(config);
  await app.listen({ port: config.port, host: config.host });
  app.log.info(`SkillTrainer clone → ${config.publicUrl}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
