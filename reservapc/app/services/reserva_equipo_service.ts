import ReservaEquipo from "#models/reserva_equipo"

export default class ReservaEquipoService {
  public static async getAll() {
    return await ReservaEquipo.all()
  }

  public static async getById(id: number) {
    return await ReservaEquipo.findOrFail(id)
  }

  public static async create(data: Partial<ReservaEquipo>) {
    return await ReservaEquipo.create(data)
  }

  public static async update(id: number, data: Partial<ReservaEquipo>) {
    const reservaEquipo = await ReservaEquipo.findOrFail(id)
    reservaEquipo.merge(data)
    await reservaEquipo.save()
    return reservaEquipo
  }

  public static async delete(id: number) {
    const reservaEquipo = await ReservaEquipo.findOrFail(id)
    await reservaEquipo.delete()
    return reservaEquipo
  }
}