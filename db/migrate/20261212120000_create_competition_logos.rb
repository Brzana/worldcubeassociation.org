# frozen_string_literal: true

class CreateCompetitionLogos < ActiveRecord::Migration[8.1]
  def change
    # The logo lives in its own table because `active_storage_attachments.record_id` is a bigint,
    #   so ActiveStorage cannot attach files to competitions (which have string IDs) directly.
    create_table :competition_logos do |t|
      t.string :competition_id, limit: 32, null: false, index: { unique: true }

      t.timestamps
    end
  end
end
