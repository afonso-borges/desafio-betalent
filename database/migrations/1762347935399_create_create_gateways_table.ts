import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'gateways'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.string('name', 254).notNullable().unique()
      table.boolean('is_active').notNullable().defaultTo(true)
      table.integer('priority').notNullable().unsigned().defaultTo(1)

      table.timestamp('created_at', { useTz: true })
      table.timestamp('updated_at', { useTz: true })

      table.index(['is_active', 'priority'])
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
