import {
  TransactionCategory,
  TransactionPaymentMethod,
  TransactionsType,
} from "@/src/generated/enums";

export const TRANSACTION_CATEGORY_LABLES = {
  EDUCATION: "Educação",
  ENTERTAINMENT: "Entretenimento",
  FOOD: "Alimentação",
  HEALTH: "Saúde",
  HOUSING: "Moradia",
  OTHER: "Outro",
  SALARY: "Salário",
  TRANSPORTATION: "Transporte",
  UTILITY: "Utilidades",
};

export const TRANSACTION_PAYMENT_METHOD_LABLES = {
  BANK_TRANSFER: "Transferência Bancária",
  BANK_SLIP: "Boleto bancário",
  CASH: "Dinheiro",
  CREDIT_CARD: "Cartão de Crédito",
  DEBIT_CARD: "Cartão de Débito",
  OTHER: "Outros",
  PIX: "Pix",
};

export const TRANSACTION_TYPE_OPTIONS = [
  {
    value: TransactionsType.EXPENSE,
    Label: "Despesa",
  },
  {
    value: TransactionsType.DEPOSIT,
    Label: "Depósito",
  },
  {
    value: TransactionsType.INVESTMENT,
    Label: "Investiemnto",
  },
];

export const TRANSACTIONS_CATEGORY_LABLES = [
  {
    value: TransactionCategory.EDUCATION,
    Label: TRANSACTION_CATEGORY_LABLES[TransactionCategory.EDUCATION],
  },
  {
    value: TransactionCategory.ENTERTAINMENT,
    Label: TRANSACTION_CATEGORY_LABLES[TransactionCategory.ENTERTAINMENT],
  },
  {
    value: TransactionCategory.FOOD,
    Label: TRANSACTION_CATEGORY_LABLES[TransactionCategory.FOOD],
  },
  {
    value: TransactionCategory.HEALTH,
    Label: TRANSACTION_CATEGORY_LABLES[TransactionCategory.HEALTH],
  },
  {
    value: TransactionCategory.HOUSING,
    Label: TRANSACTION_CATEGORY_LABLES[TransactionCategory.HOUSING],
  },
  {
    value: TransactionCategory.OTHER,
    Label: TRANSACTION_CATEGORY_LABLES[TransactionCategory.OTHER],
  },
  {
    value: TransactionCategory.SALARY,
    Label: TRANSACTION_CATEGORY_LABLES[TransactionCategory.SALARY],
  },
  {
    value: TransactionCategory.TRANSPORTATION,
    Label: TRANSACTION_CATEGORY_LABLES[TransactionCategory.TRANSPORTATION],
  },
  {
    value: TransactionCategory.UTILITY,
    Label: TRANSACTION_CATEGORY_LABLES[TransactionCategory.UTILITY],
  },
];
export const TRANSACTIONS_METHOD_OPTIONS = [
  {
    value: TransactionPaymentMethod.CASH,
    Label: TRANSACTION_PAYMENT_METHOD_LABLES[TransactionPaymentMethod.CASH],
  },
  {
    value: TransactionPaymentMethod.BANK_TRANSFER,
    Label:
      TRANSACTION_PAYMENT_METHOD_LABLES[TransactionPaymentMethod.BANK_TRANSFER],
  },
  {
    value: TransactionPaymentMethod.DEBIT_CARD,
    Label:
      TRANSACTION_PAYMENT_METHOD_LABLES[TransactionPaymentMethod.DEBIT_CARD],
  },
  {
    value: TransactionPaymentMethod.CREDIT_CARD,
    Label:
      TRANSACTION_PAYMENT_METHOD_LABLES[TransactionPaymentMethod.CREDIT_CARD],
  },
  {
    value: TransactionPaymentMethod.BANK_SLIP,
    Label:
      TRANSACTION_PAYMENT_METHOD_LABLES[TransactionPaymentMethod.BANK_SLIP],
  },
  {
    value: TransactionPaymentMethod.OTHER,
    Label: TRANSACTION_PAYMENT_METHOD_LABLES[TransactionPaymentMethod.OTHER],
  },
  {
    value: TransactionPaymentMethod.PIX,
    Label: TRANSACTION_PAYMENT_METHOD_LABLES[TransactionPaymentMethod.PIX],
  },
];
