import request from "supertest";
import app from "../src/Routes/app.js";

describe("Smart Hostel Management Backend API", () => {
  let adminToken, studentToken;

  beforeAll(async () => {
    // Login as admin and student to get tokens
    const adminLogin = await request(app).post("/auth/login").send({
      email: "admin@example.com",
      password: "adminpass",
      userType: "admin",
    });
    adminToken = adminLogin.body.token;

    const studentLogin = await request(app).post("/auth/login").send({
      email: "student@example.com",
      password: "studentpass",
      userType: "student",
    });
    studentToken = studentLogin.body.token;
  });

  // Auth Tests
  test("Should login admin and get JWT", () => {
    expect(adminToken).toBeDefined();
  });
  test("Should login student and get JWT", () => {
    expect(studentToken).toBeDefined();
  });

  // Student API tests
  test("GET /student - admin access all students", async () => {
    const res = await request(app)
      .get("/student")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("POST /student - create new student", async () => {
    const newStudent = {
      name: "Test Student",
      email: "teststudent@example.com",
      password: "testpass",
    };
    const res = await request(app)
      .post("/student")
      .set("Authorization", `Bearer ${adminToken}`)
      .send(newStudent);
    expect(res.status).toBe(201);
    expect(res.body.student.email).toBe(newStudent.email);
  });

  // Complaint Tests
  test("POST /complaint - student creates complaint", async () => {
    const res = await request(app)
      .post("/complaint")
      .set("Authorization", `Bearer ${studentToken}`)
      .send({ text: "This is a complaint." });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");
  });

  test("GET /complaint - admin can get all complaints", async () => {
    const res = await request(app)
      .get("/complaint")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  // Meal tests
  test("GET /meal - fetch all meals", async () => {
    const res = await request(app)
      .get("/meal")
      .set("Authorization", `Bearer ${studentToken}`);
    expect(res.status).toBe(200);
  });

  // Leave Requests
  test("POST /leave-request - create leave request with auto approval", async () => {
    const res = await request(app)
      .post("/leave-request")
      .set("Authorization", `Bearer ${studentToken}`)
      .send({ fromDate: "2025-10-01", toDate: "2025-10-03" });
    expect(res.status).toBe(201);
    expect(["Pending", "Approved"]).toContain(res.body.leave.status);
  });

  // Room API tests
  test("POST /rooms - admin add new room", async () => {
    const res = await request(app)
      .post("/rooms")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ number: "101", occupancy: 2, status: "Available" });
    expect(res.status).toBe(201);
    expect(res.body.number).toBe("101");
  });

  // SOS Alert tests
  test("POST /sos - student send sos alert", async () => {
    const res = await request(app)
      .post("/sos")
      .set("Authorization", `Bearer ${studentToken}`)
      .send({ message: "Emergency!" });
    expect(res.status).toBe(201);
    expect(res.body.message).toBe("Emergency!");
  });

  // Access Log tests
  test("POST /access/face-id - simulate face ID scan", async () => {
    const res = await request(app)
      .post("/access/face-id")
      .set("Authorization", `Bearer ${studentToken}`)
      .send({ imageUrl: "http://example.com/image.jpg" });
    expect(res.status).toBe(200);
    expect(["Success", "Failed"]).toContain(res.body.result);
  });

  // Biometric Auth tests
  test("POST /biometric/biometric-auth - simulated biometric auth", async () => {
    const res = await request(app)
      .post("/biometric/biometric-auth")
      .set("Authorization", `Bearer ${studentToken}`)
      .send({ imageUrl: "http://example.com/biometric.jpg" });
    expect(res.status).toBe(200);
    expect(typeof res.body.success).toBe("boolean");
  });
});

