import { createHmac, randomInt, timingSafeEqual } from 'node:crypto'

export const MAX_OTP_ATTEMPTS = 5
export const MAX_OTP_REQUESTS = 5
export const OTP_EXPIRY_MINUTES = 5
export const OTP_REQUEST_WINDOW_MINUTES = 60
export const OTP_RESEND_COOLDOWN_SECONDS = 60

export const generateOTP = () => randomInt(100000, 1000000).toString()

export const hashVerificationOTP = (orderId: string, code: string) =>
  createHmac('sha256', process.env.ORDER_VERIFICATION_SECRET!)
    .update(`${orderId}:${code}`)
    .digest('hex')

export const compareOTP = (storedHash: string, inputHash: string) => {
  const stored = Buffer.from(storedHash, 'hex')
  const input = Buffer.from(inputHash, 'hex')

  return stored.length === input.length && timingSafeEqual(stored, input)
}

export const hashOTP = (mobileNumber: string, otp: string): string =>
  createHmac('sha256', process.env.OTP_SECRET!)
    .update(`${mobileNumber}:${otp}`)
    .digest('hex')

// export const verifyOTP = (
//   mobileNumber: string,
//   otp: string,
//   storedHash: string
// ): boolean => {
//   const submittedHash = Buffer.from(hashOTP(mobileNumber, otp), 'hex')

//   const originalHash = Buffer.from(storedHash, 'hex')

//   return (
//     submittedHash.length === originalHash.length &&
//     timingSafeEqual(submittedHash, originalHash)
//   )
// }
