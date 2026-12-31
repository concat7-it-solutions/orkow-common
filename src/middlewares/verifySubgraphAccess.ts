import type { Request, Response, NextFunction } from 'express'
import { timingSafeEqual } from 'node:crypto'

const SUBGRAPH_ACCESS_TOKEN = process.env.SUBGRAPH_ACCESS_TOKEN!

if (!SUBGRAPH_ACCESS_TOKEN) {
  throw new Error('SUBGRAPH_ACCESS_TOKEN is not configured!')
}

export function verifySubgraphAccess(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const token = req.get('X-Authorization')

  if (!token) {
    return res.status(401).json({
      message: 'Unauthorized',
    })
  }

  const provided = Buffer.from(token)
  const expected = Buffer.from(SUBGRAPH_ACCESS_TOKEN)

  const isValid =
    provided.length === expected.length && timingSafeEqual(provided, expected)

  if (!isValid) {
    return res.status(401).json({
      message: 'Unauthorized',
    })
  }

  next()
}
