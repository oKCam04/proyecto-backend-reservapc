import { HttpContext } from '@adonisjs/core/http'
import ReservaEquipoService from '#services/reserva_equipo_service'

export default class ReservaEquiposController {
  public async getAll({ response }: HttpContext) {
    const equipo = await ReservaEquipoService.getAll()
    return response.ok(equipo)
  }

  public async getById({ response, params }: HttpContext) {
    const equipo = await ReservaEquipoService.getById(params.id)
    return response.ok(equipo)
  }

  public async create({ response, request }: HttpContext) {
    const data = request.only(['usuario_id','equipo_id','fechaReserva','estado'])
    const equipo = await ReservaEquipoService.create(data)
    return response.created(equipo)
  }

  public async update({ params, request, response }: HttpContext) {
    const data = request.only(['usuario_id','equipo_id','fechaReserva','estado'])
    const equipo = await ReservaEquipoService.update(params.id, data)
    return response.ok(equipo)
  }

  public async delete({ response, params }: HttpContext) {
    await ReservaEquipoService.delete(params.id)
    return response.noContent()
  }
}


