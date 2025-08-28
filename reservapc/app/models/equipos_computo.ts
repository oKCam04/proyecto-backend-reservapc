import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import ReservaEquipo from './reserva_equipo.js'
import type { HasMany } from '@adonisjs/lucid/types/relations'

export default class EquiposComputo extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare nombre : string

  @hasMany(() => ReservaEquipo, { foreignKey: 'equipo_id' })
  declare reservas: HasMany<typeof ReservaEquipo>
  
}