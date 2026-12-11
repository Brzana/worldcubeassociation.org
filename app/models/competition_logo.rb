# frozen_string_literal: true

# The logo shown on a competition's page. It is a separate record rather than an attachment on
#   the competition itself, because ActiveStorage can only attach files to records with integer IDs.
class CompetitionLogo < ApplicationRecord
  belongs_to :competition

  MAX_UPLOAD_SIZE = 2.megabytes

  has_one_attached :image do |attachable|
    attachable.variant :display, resize_to_limit: [500, 500]
  end

  validates :image, presence: true, blob: { content_type: :web_image, size_range: 0..MAX_UPLOAD_SIZE }

  def url
    Rails.application.routes.url_helpers.rails_representation_url(image.variant(:display))
  end
end
