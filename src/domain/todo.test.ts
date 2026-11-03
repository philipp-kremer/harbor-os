import { test } from "node:test";
import assert from "node:assert/strict";
import { addTodo, planToday, removeTodo, todosFor, toggleTodo, type Todo } from "./todo.ts";

function fill(n: number, workspace: "job" | "privat" = "job"): Todo[] {
  let list: Todo[] = [];
  for (let i = 1; i <= n; i++) list = addTodo(list, workspace, `Aufgabe ${i}`, String(i + (workspace === "privat" ? 100 : 0)));
  return list;
}

test("addTodo trimmt, ignoriert Leeres und verändert die Liste nicht", () => {
  const start: Todo[] = [];
  const next = addTodo(start, "job", "  Review  ", "1");
  assert.deepEqual(next, [{ id: "1", workspace: "job", text: "Review", done: false }]);
  assert.equal(start.length, 0);
  assert.equal(addTodo(next, "job", "   ", "2").length, 1);
});

test("planToday nimmt höchstens fünf, der Rest bleibt", () => {
  const { plan, rest } = planToday(fill(8), "job");
  assert.deepEqual(plan.map((t) => t.id), ["1", "2", "3", "4", "5"]);
  assert.deepEqual(rest.map((t) => t.id), ["6", "7", "8"]);
  assert.equal(planToday(fill(3), "job").rest.length, 0);
  assert.equal(planToday(fill(8), "job", 2).plan.length, 2);
});

test("planToday trennt Workspaces", () => {
  const list = [...fill(7, "job"), ...fill(2, "privat")];
  assert.equal(planToday(list, "job").plan.length, 5);
  assert.deepEqual(planToday(list, "privat").plan.map((t) => t.id), ["101", "102"]);
  assert.equal(planToday(list, "selbststaendig").plan.length, 0);
  assert.deepEqual(todosFor(list, "privat").map((t) => t.workspace), ["privat", "privat"]);
});

test("Abhaken: erledigte Aufgaben verlassen den Plan, die nächste rückt nach, nichts geht verloren", () => {
  let list = fill(6);
  list = toggleTodo(list, "job", "1");
  const { plan, rest } = planToday(list, "job");
  assert.deepEqual(plan.map((t) => t.id), ["2", "3", "4", "5", "6"]);
  assert.equal(rest.length, 0);
  assert.equal(list.length, 6);
  assert.equal(list[0].done, true);
  assert.equal(toggleTodo(list, "job", "1")[0].done, false);
});

test("Abhaken und Entfernen wirken nur im eigenen Workspace", () => {
  const list = [...fill(1, "job"), ...fill(1, "privat")];
  assert.deepEqual(toggleTodo(list, "privat", "1"), list);
  assert.equal(removeTodo(list, "privat", "1").length, 2);
  assert.deepEqual(removeTodo(list, "job", "1").map((t) => t.id), ["101"]);
});

test("Aufgaben erledigen sich nicht automatisch", () => {
  const list = fill(9);
  const again = planToday(list, "job");
  assert.ok([...again.plan, ...again.rest].every((t) => !t.done));
  assert.equal(list.length, 9);
  assert.ok(list.every((t) => !t.done));
});
