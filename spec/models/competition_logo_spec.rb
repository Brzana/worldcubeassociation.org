# frozen_string_literal: true

require 'rails_helper'

RSpec.describe CompetitionLogo do
  let(:competition) { create(:competition) }

  def new_logo(fixture, content_type)
    CompetitionLogo.new(competition: competition).tap do |logo|
      logo.image.attach(io: File.open("spec/support/#{fixture}"), filename: fixture, content_type: content_type)
    end
  end

  it "accepts a web image" do
    expect(new_logo('logo.png', 'image/png')).to be_valid
  end

  it "rejects a file that is not a web image" do
    expect(new_logo('bylaws.pdf', 'application/pdf')).not_to be_valid
  end

  it "rejects a file that only claims to be a web image" do
    expect(new_logo('bylaws.pdf', 'image/png')).not_to be_valid
  end

  it "rejects a record with no file at all" do
    expect(CompetitionLogo.new(competition: competition)).not_to be_valid
  end

  it "is destroyed along with its competition" do
    logo = create(:competition_logo, competition: competition)

    competition.destroy!

    expect(CompetitionLogo.exists?(logo.id)).to be false
  end
end
