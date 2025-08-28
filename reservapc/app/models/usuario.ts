import { DateTime } from 'luxon'
import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import ReservaEquipo from './reserva_equipo.js'
import type { HasMany } from '@adonisjs/lucid/types/relations'


export default class Usuario extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare nombrecompleto: string

  @column()
  declare email: string

  @column()
  declare password: string

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @hasMany(() => ReservaEquipo, { foreignKey: 'usuario_id' })
  declare reservausuario: HasMany<typeof ReservaEquipo>
}