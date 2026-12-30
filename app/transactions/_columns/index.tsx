"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { Transaction } from "@/src/generated/client";
import TransactionsTypeBadge from "../_components/type-badge";
import { PencilIcon, TrashIcon } from "lucide-react";
import { Button } from "@/app/_components/ui/button";
import {
  TRANSACTION_CATEGORY_LABLES,
  TRANSACTION_PAYMENT_METHOD_LABLES,
} from "@/app/_components/_constants/transactions";

export const transactionColumns: ColumnDef<Transaction>[] = [
  {
    accessorKey: "name",
    header: "Nome",
  },
  {
    accessorKey: "type",
    header: "Tipo",
    cell: ({ row }) => {
      const transaction = row.original;
      return <TransactionsTypeBadge transaction={transaction} />;
    },
  },
  {
    accessorKey: "category",
    header: "Categoria",
    cell: ({ row }) => {
      const transaction = row.original;
      return TRANSACTION_CATEGORY_LABLES[transaction.category] ?? "-";
    },
  },
  {
    accessorKey: "paymentMethod",
    header: "Método de Pagamento",
    cell: ({ row }) => {
      const transaction = row.original;
      return (
        TRANSACTION_PAYMENT_METHOD_LABLES[transaction.paymentMethod] ?? "-"
      );
    },
  },
  {
    accessorKey: "date",
    header: "Data",
    cell: ({ row }) => {
      const transaction = row.original;

      return new Date(transaction.date).toLocaleDateString("pt-PT", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });
    },
  },
  {
    accessorKey: "amount",
    header: "Valor",
    cell: ({ row }) => {
      const transaction = row.original;

      return new Intl.NumberFormat("pt-AO", {
        style: "currency",
        currency: "AOA", // ISO correcto
      }).format(Number(transaction.amount));
    },
  },
  {
    id: "actions", // melhor que accessorKey fictício
    header: "Acções",
    cell: () => {
      return (
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="text-muted-foreground">
            <PencilIcon size={16} />
          </Button>

          <Button variant="ghost" size="icon" className="text-muted-foreground">
            <TrashIcon size={16} />
          </Button>
        </div>
      );
    },
  },
];

//"use client";

// import { ColumnDef } from "@tanstack/react-table";
// import { Transaction } from "@/src/generated/client";
// import TrasactionsTypeBadge from "../_components/type-badge";
// import { PencilIcon, TrashIcon } from "lucide-react";
// import { Button } from "@/app/_components/ui/button";
// import {
//   TRANSACTION_CATEGORY_LABLES,
//   TRANSACTION_PAYMENT_METHOD_LABLES,
// } from "@/app/_components/_constants/transactions";

// export const TransactionColumns: ColumnDef<Transaction>[] = [
//   {
//     accessorKey: "name",
//     header: "Name",
//   },
//   {
//     accessorKey: "type",
//     header: "Tipo",
//     cell: ({ row: { original: transaction } }) => (
//       <TrasactionsTypeBadge transaction={transaction} />
//     ),
//   },
//   {
//     accessorKey: "category",
//     header: "Categoria",
//     cell: ({ row: { original: transaction } }) =>
//       TRANSACTION_CATEGORY_LABLES[transaction.category],
//   },
//   {
//     accessorKey: "paymentMethod",
//     header: "Método de Pagamento",
//     cell: ({ row: { original: transaction } }) =>
//       TRANSACTION_PAYMENT_METHOD_LABLES[transaction.paymentMethod],
//   },
//   {
//     accessorKey: "date",
//     header: "Data",
//     cell: ({ row: { original: transaction } }) =>
//       new Date(transaction.date).toLocaleDateString("pt-BR", {
//         day: "2-digit",
//         month: "long",
//         year: "numeric",
//       }),
//   },
//   {
//     accessorKey: "amount",
//     header: "Valor",
//     cell: ({ row: { original: transaction } }) =>
//       new Intl.NumberFormat("pt-BR", {
//         style: "currency",
//         currency: "AKZ",
//       }).format(Number(transaction.amount)),
//   },
//   {
//     accessorKey: "other",
//     header: "Outros",
//     cell: () => {
//       return (
//         <div className="space-x-1">
//           <Button variant="ghost" size="icon" className="text-muted-foreground">
//             <PencilIcon />
//           </Button>
//           <Button variant="ghost" size="icon" className="text-muted-foreground">
//             <TrashIcon />
//           </Button>
//         </div>
//       );
//     },
//   },
// ];
