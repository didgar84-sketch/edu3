export async function POST(req) {
  const body = await req.json();
  const question = body.question || "";
  return Response.json({
    ok: true,
    message: "تشخیص اولیه انجام شد. این فقط نسخه نمونه است.",
    input: question
  });
}
