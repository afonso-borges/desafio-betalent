import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'transactions'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      table.integer('client_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('clients')
        .onDelete('RESTRICT')

      table.integer('gateway_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('gateways')
        .onDelete('RESTRICT')

      table.string('external_id', 254).nullable()

      table.enum('status', [
        'pending',
        'processing',
        'approved',
        'failed',
        'refunded',
        'cancelled',
      ]).notNullable().defaultTo('pending')

      table.bigInteger('amount').unsigned().notNullable()


      table.timestamp('created_at', { useTz: true })
      table.timestamp('updated_at', { useTz: true })

      table.index(['client_id'])
      table.index(['gateway_id'])
      table.index(['external_id'])
      table.index(['status'])
      table.index(['created_at'])
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
