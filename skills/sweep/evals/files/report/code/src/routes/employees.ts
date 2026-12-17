import { Elysia } from "elysia";
import { toCsv } from "../lib/csv";
export const employees = new Elysia({ prefix: "/employees" })
  .get("/", ({ db }) => db.employee.findMany())
  // HR export, permission export:employee
  .get("/export", async ({ db, set }) => {
    set.headers["content-type"] = "text/csv";
    return toCsv(await db.employee.findMany());
  });
