import { z } from "zod";
import {
  TransactionCategory,
  TransactionPaymentMethod,
  TransactionsType,
} from "@/src/generated/enums";

export const transactionSchema = z.object({
  name: z.string().trim().min(1),
  amount: z.coerce.string(),
  type: z.nativeEnum(TransactionsType),
  category: z.nativeEnum(TransactionCategory),
  paymentMethod: z.nativeEnum(TransactionPaymentMethod),
  date: z.date(),
});

export type TransactionInput = z.infer<typeof transactionSchema>;
