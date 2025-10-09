import { NextApiRequest, NextApiResponse } from 'next'
import { getSession } from 'next-auth/react'
import { providers } from 'next-auth/providers'
import { prisma } from '@/lib/prisma'

/**
 * API endpoint for handling OAuth callbacks
 *
 * @param {NextApiRequest} req - The incoming request object
 * @param {NextApiResponse} res - The outgoing response object
 */
export default async function callback(req: NextApiRequest, res: NextApiResponse) {
  try {
    // Get the user session
    const session = await getSession({ req })

    // Check if the user is authenticated
    if (!session) {
      return res.status(401).json({ error: 'Unauthorized' })
    }

    // Get the provider from the request parameters
    const provider = req.query.provider

    // Check if the provider is supported
    if (!providers.includes(provider)) {
      return res.status(400).json({ error: 'Unsupported provider' })
    }

    // Get the user from the database
    const user = await prisma.user.findUnique({ where: { email: session.user.email } })

    // Check if the user exists
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    // Link the user account with the provider
    await prisma.user.update({
      where: { id: user.id },
      data: { [provider]: session.user.id }
    })

    // Redirect the user to the dashboard
    res.redirect('/dashboard')
  } catch (error) {
    // Log the error and return a server error response
    console.error(error)
    res.status(500).json({ error: 'Server error' })
  }
}