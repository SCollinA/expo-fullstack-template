export const up = pgm => {
  pgm.createTable("account", {
    account_id: { type: "text", primaryKey: true },
    name: { type: "text", notNull: true },
    created_at: { type: "timestamptz", notNull: true },
  })
  pgm.createTable("catalog_item", {
    item_id: { type: "text", primaryKey: true },
    name: { type: "text", notNull: true },
    summary: { type: "text", notNull: true },
    status: { type: "text", notNull: true },
    updated_at: { type: "timestamptz", notNull: true },
  })
  pgm.createTable("job_state", {
    job_name: { type: "text", primaryKey: true },
    status: { type: "text", notNull: true },
    updated_at: { type: "timestamptz", notNull: true },
  })
}

export const down = pgm => {
  pgm.dropTable("job_state")
  pgm.dropTable("catalog_item")
  pgm.dropTable("account")
}
