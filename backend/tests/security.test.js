import { test } from "node:test";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import User from "../models/User.js";
import Book from "../models/Book.js";
import authenticate, { requireAdmin, requireOwnerOrAdmin } from "../middleware/auth.js";
import authRoutes from "../routes/auth.js";
import bookRoutes from "../routes/books.js";
import userRoutes from "../routes/users.js";

function response() {
  return { statusCode: 200, body: undefined, status(code) { this.statusCode = code; return this; }, json(body) { this.body = body; return this; } };
}
function route(router, method, path) {
  const layer = router.stack.find(l => l.route?.path === path && l.route.methods[method]);
  assert.ok(layer, "Expected route");
  return layer.route.stack.map(l => l.handle);
}
const secret = randomBytes(32).toString("hex");
process.env.JWT_SECRET = secret;
const token = id => jwt.sign({ userId: id }, secret, { algorithm: "HS256", expiresIn: "5m" });

test("missing authorization rejected", async () => {
  const res = response();
  await authenticate({ headers: {} }, res, () => assert.fail("unexpected next"));
  assert.equal(res.statusCode, 401);
});
test("invalid or expired JWT rejected", async () => {
  for (const value of ["invalid", jwt.sign({ userId: "test" }, secret, { expiresIn: -1 })]) {
    const res = response();
    await authenticate({ headers: { authorization: "Bearer " + value } }, res, () => assert.fail("unexpected next"));
    assert.equal(res.statusCode, 401);
  }
});
test("verified identity is loaded from database, not request body", async t => {
  t.mock.method(User, "findById", () => ({ select: async () => ({ id: "member", isAdmin: false }) }));
  const req = { headers: { authorization: "Bearer " + token("member") }, body: { isAdmin: true } };
  let passed = false;
  await authenticate(req, response(), () => { passed = true; });
  assert.equal(passed, true);
  assert.equal(req.user.isAdmin, false);
  const res = response();
  requireAdmin(req, res, () => assert.fail("unexpected next"));
  assert.equal(res.statusCode, 403);
});
test("admin role permits authorized operation", () => {
  let passed = false;
  requireAdmin({ user: { isAdmin: true } }, response(), () => { passed = true; });
  assert.equal(passed, true);
});
test("member cannot access another account", () => {
  const res = response();
  requireOwnerOrAdmin({ user: { id: "member", isAdmin: false }, params: { id: "other" } }, res, () => assert.fail("unexpected next"));
  assert.equal(res.statusCode, 403);
});
test("account owner can access own account", () => {
  let passed = false;
  requireOwnerOrAdmin({ user: { id: "member", isAdmin: false }, params: { id: "member" } }, response(), () => { passed = true; });
  assert.equal(passed, true);
});
test("sign-in rejects non-string identifiers before database lookup", async t => {
  t.mock.method(User, "findOne", () => assert.fail("invalid input reached lookup"));
  const handler = route(authRoutes, "post", "/signin").at(-1);
  for (const body of [{ admissionId: {}, password: "test-only" }, { employeeId: [], password: "test-only" }, { admissionId: "member", password: {} }]) {
    const res = response();
    await handler({ body }, res);
    assert.equal(res.statusCode, 400);
  }
});
test("sign-in response omits password and issues verifiable token", async t => {
  const password = randomBytes(16).toString("hex");
  const hash = await bcrypt.hash(password, 4);
  t.mock.method(User, "findOne", () => ({ select: async () => ({ id: "member", password: hash, _doc: { password: hash, userFullName: "Fictional Member" } }) }));
  const res = response();
  await route(authRoutes, "post", "/signin").at(-1)({ body: { admissionId: "member", password } }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(Object.hasOwn(res.body, "password"), false);
  assert.equal(jwt.verify(res.body.token, secret, { algorithms: ["HS256"] }).userId, "member");
});
test("registration and private member routes include authentication and role checks", () => {
  assert.deepEqual(route(authRoutes, "post", "/register").slice(0, 2), [authenticate, requireAdmin]);
  assert.deepEqual(route(userRoutes, "get", "/allmembers").slice(0, 2), [authenticate, requireAdmin]);
  assert.deepEqual(route(userRoutes, "get", "/getuser/:id").slice(0, 2), [authenticate, requireOwnerOrAdmin]);
  assert.equal(User.schema.path("password").options.select, false);
});
test("missing book returns controlled 404", async t => {
  t.mock.method(Book, "findOne", async () => null);
  const res = response();
  await route(bookRoutes, "delete", "/removebook/:id").at(-1)({ user: { isAdmin: true }, params: { id: "fictional-book" } }, res);
  assert.equal(res.statusCode, 404);
});
