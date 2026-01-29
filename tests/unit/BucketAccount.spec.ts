import { describe, it, expect } from "vitest"
import { BucketAccount } from "../../src/domain/BucketAccount.js"

describe("BucketAccount", () => {
  it("applies payment in correct priority order", () => {
    const account = new BucketAccount()

    account.setLimit(1000)
    account.fee(50)
    account.interestCharge(30)
    account.purchase(200)

    account.payment(100)

    expect(account.getState()).toEqual({
      principal: 180,
      interest: 0,
      fees: 0,
      "available-limit": 820
    })
  })
})
