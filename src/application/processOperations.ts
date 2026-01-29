import { BucketAccount } from "../domain/BucketAccount.js"

export type OperationType =
  | "set-limit"
  | "purchase"
  | "fee"
  | "interest"
  | "payment"

export interface Operation {
  type: OperationType
  amount: number
}

export function processOperations(operations: Operation[]) {
  const account = new BucketAccount()
  const states = []

  for (const operation of operations) {
    switch (operation.type) {
      case "set-limit":
        account.setLimit(operation.amount)
        break
      case "purchase":
        account.purchase(operation.amount)
        break
      case "fee":
        account.fee(operation.amount)
        break
      case "interest":
        account.interestCharge(operation.amount)
        break
      case "payment":
        account.payment(operation.amount)
        break
    }

    states.push(account.getState())
  }

  return states
}
