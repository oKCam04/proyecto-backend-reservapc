import Usuario from "#models/usuario"

export default class UsuarioService {
  public static async getAll() {
    return await Usuario.all()
  }

  public static async getById(id: number) {
    return await Usuario.findOrFail(id)
  }

  public static async update(id: number, data: Partial<Usuario>) {
    const usuario = await Usuario.findOrFail(id)
    usuario.merge(data)
    await usuario.save()
    return usuario
  }

  public static async delete(id: number) {
    const usuario = await Usuario.findOrFail(id)
    await usuario.delete()
    return usuario
  }
}