    export class BucketAccount {
  private principal = 0
  private interest = 0
  private fees = 0
  private creditLimit = 0

  setLimit(amount: number) {
    this.creditLimit = amount
    this.principal = 0
    this.interest = 0
    this.fees = 0
  }

  purchase(amount: number) {
    this.principal += amount
  }

  fee(amount: number) {
    this.fees += amount
  }

  interestCharge(amount: number) {
    this.interest += amount
  }

  payment(amount: number) {
    let remaining = amount

    const payFees = Math.min(remaining, this.fees)
    this.fees -= payFees
    remaining -= payFees

    const payInterest = Math.min(remaining, this.interest)
    this.interest -= payInterest
    remaining -= payInterest

    const payPrincipal = Math.min(remaining, this.principal)
    this.principal -= payPrincipal
  }

  getState() {
    return {
      principal: round(this.principal),
      interest: round(this.interest),
      fees: round(this.fees),
      "available-limit": round(this.creditLimit - this.principal)
    }
  }
}

function round(value: number): number {
  return Math.round(value * 100) / 100
}
