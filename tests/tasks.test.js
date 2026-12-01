// tests/tasks.test.js
import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import app from "../src/app.js";
import { resetTasks } from "../src/tasks.js";

beforeEach(() => {
  resetTasks();
});

describe("GET /tasks", () => {
  it("returns an empty array when no tasks exist", async () => {
    const response = await request(app).get("/tasks");

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });
});

describe("POST /tasks", () => {
  it("creates a task and returns it with an id", async () => {
    const response = await request(app)
      .post("/tasks")
      .send({ title: "Write tests first" });

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({
      title: "Write tests first",
      done: false,
    });
    expect(response.body.id).toBeDefined();
  });
});

describe("GET /tasks/:id", () => {
  it("returns the task with the given id", async () => {
    const created = await request(app)
      .post("/tasks")
      .send({ title: "Read the docs" });

    const response = await request(app).get(`/tasks/${created.body.id}`);

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ title: "Read the docs" });
  });

  it("returns 404 when the task does not exist", async () => {
    const response = await request(app).get("/tasks/999");

    expect(response.status).toBe(404);
  });
});

describe("DELETE /tasks/:id", () => {
  it("removes the task and returns 204", async () => {
    const created = await request(app)
      .post("/tasks")
      .send({ title: "To be deleted" });

    const response = await request(app).delete(`/tasks/${created.body.id}`);
    expect(response.status).toBe(204);

    const check = await request(app).get(`/tasks/${created.body.id}`);
    expect(check.status).toBe(404);
  });

  it("returns 404 when deleting a non-existent task", async () => {
    const response = await request(app).delete("/tasks/999");
    expect(response.status).toBe(404);
  });
});