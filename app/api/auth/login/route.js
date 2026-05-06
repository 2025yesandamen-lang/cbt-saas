import jwt from "jsonwebtoken";

export async function POST(req) {
  const { email, password } = await req.json();

  // MOCK USERS (replace with DB later)
  const users = [
    { email: "admin@cbt.com", password: "1234", role: "admin", schoolId: "1" },
    { email: "student@cbt.com", password: "1234", role: "student", schoolId: "1" }
  ];

  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return Response.json({ error: "Invalid login" }, { status: 401 });
  }

  const token = jwt.sign(
    { email: user.email, role: user.role, schoolId: user.schoolId },
    process.env.JWT_SECRET
  );

  return Response.json({ token, role: user.role });
}