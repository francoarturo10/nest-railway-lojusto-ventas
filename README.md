<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.prisma.io/" target="_blank">
  <img src="https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma&logoColor=white" alt="Prisma ORM" />
</a>
</p>

## Description

Aplicacion Web: **POS-VENTAS: Toma pedidos**, para el Restaurante de comida rapida - **Lo justo**.

## Project setup

Con npm instalamos 
```bash
$ npm i -g @nestjs/cli
```
Con **nest.js** creamos nuestro proyecto
```bash
$ nest new nombre_proyecto
```
Centralizar tus variables de entorno (puerto del servidor, cadena de conexión, secretos, etc.)
```bash
$ npm install @nestjs/config
```
```ts
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true })],
})
export class AppModule {}

```
Para validar y transformar datos entrantes.

Creacion de DTOs.
```bash
$ npm install class-validator class-transformer
```

Hash para las contraseñas
```bash
$ npm install argon2
```


## Instalando Prisma ORM v7.10.1

```bash
# instalando la linea de comandos de prisma v7.10.1 el CLI
$ npm i prisma@7

# Es el ORM(inyeccion de dependicas), crea el servicio para transacciones
$ npm i @prisma/client@7

# Adaptador para conectarse a PostgreSQL
$ npm install @prisma/adapter-pg@7 pg

# Agrega tipos de TypeScript para PostgreSQL como dependencia de desarrollo.
$ npm i -D @types/pg

# Inicializa prisma, y crea los archivos: prisma/schema.prisma, .env y prisma7.config.ts
$ npx prisma init --datasource-provider postgresql
```

## Generando primera migracion a la base de datos neon

```bash
# Genera archivos SQL y los ejecuta directamente sobre la base de datos de NEON.
$ npx prisma migrate dev --name init
```
Si tienes problemas con Prisma Client o te marca que no lo reconoce en el servicio, solo tienes
que cambiar la carpeta raiz del proyecto, lo puedes encontrar en: 
```json
# tsconfig.build.json
"compilerOptions": {
  "rootDir": "."
}
```
```bash
# tsconfig.json
"rootDir": "."
```

## Crear comunicacion para toda la aplicacion

```bash
# convierte tu esquema de Prisma en un cliente que NestJS puede utilizar para comunicarse con PostgreSQL
# tambien genera la carpeta generated/prisma para que el servicio src/prisma se utilice en toda la app.
$ npx prisma generate --config ./prisma7.config.ts
```

## Observability

In production applications, observability is essential for understanding how your system behaves, detecting issues early, and maintaining reliable performance.

[NestJS Observe](https://observe.nestjs.com) automatically instruments your NestJS application, giving you deep visibility into your system with minimal setup:

- **Distributed tracing:** Follow requests across services and understand how they flow through your system.
- **Waterfall analysis:** Visualize request execution and identify slow operations, bottlenecks, and unexpected delays.
- **Performance analysis:** Analyze application performance in real time and quickly pinpoint areas that need optimization.
- **Metrics:** Track key application and infrastructure metrics to understand system health and performance trends.
- **Logging:** Centralize and correlate logs with traces and other telemetry to make debugging easier.
- **Error tracking:** Detect errors quickly and investigate their root causes with the surrounding context.
- **SLA monitoring:** Track service-level objectives and identify when your application is approaching or exceeding defined thresholds.
- **Alarms and alerts:** Set up alerts for critical errors, performance degradation, SLA violations, and other anomalies so your team can react quickly.

To add it to this project, run this and approve the code it prints at [observe.nestjs.com/link](https://observe.nestjs.com/link) - signing up for free if you have no account:

```bash
$ npx @nestjs/observe link
```

It installs `@nestjs/observe`, wires it into `AppModule` and `main.ts`, and writes the app key and secret into `.env`, which every `nest start` script (`start`, `start:dev`, `start:debug`) then loads. In production, set `OBSERVE_APP_KEY` and `OBSERVE_APP_SECRET` in the environment instead.

Or do it by hand:

```bash
$ npm install @nestjs/observe
```

Then follow the [setup guide](https://docs.nestjs.com/observability/sdk) - it takes a single import and an app key.

The free plan needs no payment details and covers 300,000 events a month. You can also browse the [live demo](https://www.observe-demo.nestjs.com/dashboard) first - the whole dashboard over a busy service's data, with nothing to install.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Auto-instrument your application with [NestJS Observe](https://observe.nestjs.com). Distributed tracing, metrics, and logging made easy. Error tracking and performance monitoring for your NestJS applications.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
