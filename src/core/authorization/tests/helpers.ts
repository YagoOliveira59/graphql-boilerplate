// ─── Authorization Test Helpers ────────────────────────────────────────────────
// Creates a user in the test database and signs an internal JWT for it, so
// integration tests can call authenticated GraphQL operations without Firebase.
//
// The token carries no embedded Firebase token (tokenFb), so checkAuthToken
// skips the Firebase user record lookup. It is signed with APP_TOKEN_SECRET,
// the same RS256 private key the server uses.

import { faker } from '@faker-js/faker'
import { sign } from 'jsonwebtoken'

import { AuthTokenPayload } from '@/core/authorization/types'
import { UserRole } from '@/core/entities/user/model/types'
import { models } from '@/core/shared/models'

const TOKEN_LIFETIME_SECONDS = 60 * 60

/** Creates a test user and returns it with ready-to-use Authorization headers. */
export const createAuthenticatedUser = async ({ role = 'USER' }: { role?: UserRole } = {}) => {
  const secret = process.env.APP_TOKEN_SECRET
  if (!secret) throw new Error('Environment variable APP_TOKEN_SECRET not set')

  const user = await models.User.create({
    email: faker.internet.email().toLowerCase(),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    role
  })

  const iat = Math.floor(Date.now() / 1000)
  const payload: AuthTokenPayload = {
    userId: user._id.toString(),
    userRole: user.role,
    features: { isAdmin: role === 'ADMIN' },
    iat,
    exp: iat + TOKEN_LIFETIME_SECONDS
  }
  const token = sign(payload, secret.replace(/\\n/g, '\n'), { algorithm: 'RS256' })

  return { user, headers: { Authorization: `Bearer ${token}` } }
}
