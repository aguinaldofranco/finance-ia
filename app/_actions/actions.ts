"use server";

import prisma from "@/_lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { Prisma } from "@/src/generated/client";
import { transactionSchema, TransactionInput } from "@/_lib/transaction-schema";

export async function addTransaction(data: TransactionInput) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const parsed = transactionSchema.parse(data);

  await prisma.transaction.create({
    data: {
      ...parsed,
      amount: new Prisma.Decimal(parsed.amount),
      userId,
    },
  });
}

//"use server";

// import {
//   TransactionCategory,
//   TransactionPaymentMethod,
//   TransactionsType,
// } from "@/src/generated/enums";

// import { Prisma } from "@/src/generated/client";
// import prisma from "@/_lib/prisma";
// import { auth } from "@clerk/nextjs/server";

// export async function addTransaction(formData: FormData): Promise<void> {
//   const { userId } = await auth();
//   const name = formData.get("name") as string;
//   const amount = formData.get("amount") as string;
//   const type = formData.get("type") as string;
//   const category = formData.get("category") as string;
//   const paymentMethod = formData.get("paymentMethod") as string;
//   const date = formData.get("date") as string;

//   if (
//     !name ||
//     !amount ||
//     !type ||
//     !category ||
//     !paymentMethod ||
//     !date ||
//     !userId
//   ) {
//     throw new Error("Unauthourized");
//   }

//   await prisma.transaction.create({
//     data: {
//       name,
//       amount: new Prisma.Decimal(amount),
//       type: type as TransactionsType,
//       category: category as TransactionCategory,
//       paymentMethod: paymentMethod as TransactionPaymentMethod,
//       date: new Date(date),
//       userId,
//     },
//   });
// }
