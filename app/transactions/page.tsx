import prisma from "../../_lib/prisma";
import { DataTable } from "../_components/ui/data-table";
import { TransactionColumns } from "./_columns";
import AddTransactionButton from "../_components/add-transactions-button";

const TrasactionsPage = async () => {
  const transactions = await prisma.transaction.findMany({});
  return (
    <div className="space-y-6 p-6">
      <div className="mb-4 flex items-center justify-between p-8">
        <h1 className="text-2xl font-bold">Transação</h1>
        <AddTransactionButton />
      </div>

      <DataTable columns={TransactionColumns} data={transactions} />
    </div>
  );
};

export default TrasactionsPage;
