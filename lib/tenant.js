export function getSchoolContext(req) {
  const schoolId = req.headers.get("x-school-id") || "default";
  return { schoolId };
}