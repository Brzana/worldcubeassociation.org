# frozen_string_literal: true

FactoryBot.define do
  factory :competition_logo do
    competition
    image { Rack::Test::UploadedFile.new('spec/support/logo.png', 'image/png') }
  end
end
