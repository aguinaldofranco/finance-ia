import { ArrowDownUpIcon } from "lucide-react";
import { Button } from "../_components/ui/button";
import prisma from "../../_lib/prisma";
import { DataTable } from "../_components/ui/data-table";
import { TransactionColumns } from "./_columns";

const TrasactionsPage = async () => {
  const transactions = await prisma.transaction.findMany({});
  return (
    <div className="space-y-6 p-6">
      <div className="mb-4 flex items-center justify-between p-8">
        <h1 className="text-2xl font-bold">Transação</h1>
        <Button className="rounded-full font-bold">
          Adicionar transação
          <ArrowDownUpIcon className="mr-1" />
        </Button>
      </div>

      <DataTable columns={TransactionColumns} data={transactions} />
    </div>
  );
};

export default TrasactionsPage;
