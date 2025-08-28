import { HttpContext } from '@adonisjs/core/http'
import UsuarioService from '#services/usuario_service'

export default class UsuarioController {
  public async getAll({ response }: HttpContext) {
    const equipo = await UsuarioService.getAll()
    return response.ok(equipo)
  }

  public async getById({ response, params }: HttpContext) {
    const equipo = await UsuarioService.getById(params.id)
    return response.ok(equipo)
  }

  public async update({ params, request, response }: HttpContext) {
    const data = request.only(['nombrecompleto','email'])
    const equipo = await UsuarioService.update(params.id, data)
    return response.ok(equipo)
  }

  public async delete({ response, params }: HttpContext) {
    await UsuarioService.delete(params.id)
    return response.noContent()
  }
}


