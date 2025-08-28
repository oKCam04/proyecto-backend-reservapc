import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import Usuario from './usuario.js'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import EquiposComputo from './equipos_computo.js'

export default class ReservaEquipo extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare usuario_id: number

  @column()
  declare equipo_id: number

  @column({columnName: 'fechaReserva'})
  declare fechaReserva: Date

  @column()
  declare estado: string

  @belongsTo(() => Usuario, { foreignKey: 'usuario_id' })
  declare reservausuario: BelongsTo<typeof Usuario>

  @belongsTo(() => EquiposComputo, { foreignKey: 'equipo_id' })
  declare equipo: BelongsTo<typeof EquiposComputo>
  
}