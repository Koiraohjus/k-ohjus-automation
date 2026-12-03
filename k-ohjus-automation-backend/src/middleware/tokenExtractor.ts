import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

const tokenExtractor = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authorization = req.get('authorization')

  if (
    !authorization ||
    !authorization.startsWith('Bearer ')
  ) {
    return res.status(401).json({
      error: 'Token missing'
    })
  }

  const token = authorization.replace(
    'Bearer ',
    ''
  )

  try {
    jwt.verify(
      token,
      process.env.JWT_SECRET as string
    )

    next()
  } catch {
    return res.status(401).json({
      error: 'Invalid token'
    })
  }
}

export default tokenExtractor