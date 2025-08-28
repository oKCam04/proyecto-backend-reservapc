import { HttpContext } from '@adonisjs/core/http'
import EquiposComputoService from '#services/equipo_computo_service'
export default class EquiposComputoController {
  public async getAll({ response }: HttpContext) {
    const equipo = await EquiposComputoService.getAll()
    return response.ok(equipo)
  }

  public async getById({ response, params }: HttpContext) {
    const equipo = await EquiposComputoService.getById(params.id)
    return response.ok(equipo)
  }

  public async create({ response, request }: HttpContext) {
    const data = request.only(['nombre'])
    const equipo = await EquiposComputoService.create(data)
    return response.created(equipo)
  }

  public async update({ params, request, response }: HttpContext) {
    const data = request.only(['nombre'])
    const equipo = await EquiposComputoService.update(params.id, data)
    return response.ok(equipo)
  }

  public async delete({ response, params }: HttpContext) {
    await EquiposComputoService.delete(params.id)
    return response.noContent()
  }
}
