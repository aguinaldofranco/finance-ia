import { Transaction, TransactionsType } from "@/app/generated/prisma/client";
import { Badge, CircleIcon } from "lucide-react";

interface TransactionTypeBadgeProps {
  transaction: Transaction;
}

const TrasactionsTypeBadge = ({ transaction }: TransactionTypeBadgeProps) => {
  if (transaction.type === TransactionsType.EXPENSE) {
    return (
      <Badge className="bg-muted text-destructive hover:bg-muted bg-opacity-10 font-bold">
        <CircleIcon className="fill-destructive mr-2" size={10} />
        Despesa
      </Badge>
    );
  }
  if (transaction.type === TransactionsType.INVESTMENT) {
    return (
      <Badge className="hover:bg-muted bg-white font-bold text-white">
        <CircleIcon className="mr-2 fill-white" size={10} />
        Investimento
      </Badge>
    );
  }
};

export default TrasactionsTypeBadge;
