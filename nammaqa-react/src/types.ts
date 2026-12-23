export interface Account {
  name?: string
  email?: string
  mobile: string
  emailVerified?: boolean
  mobileVerified?: boolean
  verified?: boolean
  createdAt?: number
}

export interface Session {
  mobile: string
  at?: number
}

export function isAccount(value: unknown): value is Account {
  return typeof value === 'object' && value !== null &&
    'mobile' in value && typeof value.mobile === 'string' &&
    (!('name' in value) || typeof value.name === 'string') &&
    (!('email' in value) || typeof value.email === 'string') &&
    (!('emailVerified' in value) || typeof value.emailVerified === 'boolean') &&
    (!('mobileVerified' in value) || typeof value.mobileVerified === 'boolean') &&
    (!('verified' in value) || typeof value.verified === 'boolean') &&
    (!('createdAt' in value) || typeof value.createdAt === 'number')
}
