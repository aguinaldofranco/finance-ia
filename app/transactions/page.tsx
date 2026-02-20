import { db } from "@/app/_lib/prisma";

export default async function Test() {
  const data = await db.$queryRaw`SELECT 1`;
  console.log(data);

  return <div>OK</div>;
}
