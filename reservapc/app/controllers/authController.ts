import AuthService from '#services/auth_service'
import type { HttpContext } from '@adonisjs/core/http'

const authService = new AuthService()

export default class AuthController {
  async register({ request, response }: HttpContext) {
    const { nombrecompleto, email, password } = request.only([
      'nombrecompleto',
      'email',
      'password',
    ])

    const resultado = await authService.register(nombrecompleto, email, password)

    return response.status(201).json(resultado)
  }

  async login({ request, response }: HttpContext) {
    const { email, password } = request.only(['email', 'password'])
    const resultado = await authService.login(email, password)
    return response.json(resultado)
  }
}
