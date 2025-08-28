import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'reserva_equipos'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.integer('usuario_id').unsigned().references('id').inTable('usuarios').onDelete('CASCADE').notNullable()
      table.integer('equipo_id').unsigned().references('id').inTable('equipos_computos').onDelete('CASCADE').notNullable()
      table.date('fechaReserva').notNullable
      table.enu('estado',['Reservado','Disponible'])
      
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}