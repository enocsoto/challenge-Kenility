<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

<p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>

<p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
</p>

# E-commerce API Challenge (NestJS + MongoDB)

This repository contains a backend solution for an E-commerce Code Challenge, built with **NestJS**, **MongoDB** (`@nestjs/mongoose`), and secured using **JWT Authentication** and **Role-Based Access Control (RBAC)**.

## Requirements Implemented

* **Authentication:** JWT implementation with protected routes (`/products`, `/orders`, `/user`).
* **Authorization:** Custom `RolesGuard` restricting certain endpoints (e.g., product creation, user management) to the `admin` role.
* **Data Modeling:** Clean separation of `Product`, `User`, and an embedded snapshot for `Order` items.
* **Functionality:** CRUD operations, advanced product search/filtering/pagination, and complex MongoDB aggregation reports.
* **Documentation:** Complete API documentation generated using **Swagger/OpenAPI**.

---

## Project Setup

Clone the repository and install dependencies:

```bash
$ yarn install