import EquiposComputo from "#models/equipos_computo"
export default class EquiposComputoService {
  public static async getAll() {
    return await EquiposComputo.all()
  }

  public static async getById(id: number) {
    return await EquiposComputo.findOrFail(id)
  }

  public static async create(data: Partial<EquiposComputo>) {
    return await EquiposComputo.create(data)
  }

  public static async update(id: number, data: Partial<EquiposComputo>) {
    const equiposComputo = await EquiposComputo.findOrFail(id)
    equiposComputo.merge(data)
    await equiposComputo.save()
    return EquiposComputo
  }

  public static async delete(id: number) {
    const equiposComputo = await EquiposComputo.findOrFail(id)
    await equiposComputo.delete()
    return EquiposComputo
  }
}