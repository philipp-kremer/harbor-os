import { test } from "node:test";
import assert from "node:assert/strict";
import { greeting, addTodo, toggleTodo, removeTodo, todosFor, openCount, type Todo } from "./heute.ts";

test("Begrüßung nach Stunde", () => {
  assert.equal(greeting(0), "Guten Morgen.");
  assert.equal(greeting(10), "Guten Morgen.");
  assert.equal(greeting(11), "Guten Tag.");
  assert.equal(greeting(17), "Guten Tag.");
  assert.equal(greeting(18), "Guten Abend.");
  assert.equal(greeting(23), "Guten Abend.");
});

test("addTodo trimmt, ignoriert Leeres und verändert die Liste nicht", () => {
  const start: Todo[] = [];
  const next = addTodo(start, "job", "  Review  ", 1);
  assert.deepEqual(next, [{ id: 1, workspace: "job", text: "Review", done: false }]);
  assert.equal(start.length, 0);
  assert.equal(addTodo(next, "job", "   ", 2).length, 1);
});

test("toggle, remove und Zählung", () => {
  let list = addTodo(addTodo([], "privat", "A", 1), "privat", "B", 2);
  list = toggleTodo(list, 1);
  assert.equal(openCount(list), 1);
  list = toggleTodo(list, 1);
  assert.equal(openCount(list), 2);
  assert.deepEqual(removeTodo(list, 1).map((t) => t.id), [2]);
});

test("Aufgaben bleiben im eigenen Workspace", () => {
  const list = addTodo(addTodo([], "job", "Firma", 1), "privat", "Privat", 2);
  assert.deepEqual(todosFor(list, "privat").map((t) => t.text), ["Privat"]);
  assert.equal(todosFor(list, "selbststaendig").length, 0);
});
