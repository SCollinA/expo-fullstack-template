export const up = pgm => {
  pgm.sql(
    "INSERT INTO catalog_item (item_id, name, summary, status, updated_at) VALUES ('item_demo', 'Demo item', 'A placeholder catalog record.', 'published', NOW())",
  )
}

export const down = pgm => {
  pgm.sql("DELETE FROM catalog_item WHERE item_id = 'item_demo'")
}
