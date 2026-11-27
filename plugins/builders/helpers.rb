class Builders::Helpers < SiteBuilder
  def build
    # Fingerprinted URL for a file in frontend/images/ (esbuild manifest).
    # fingerprinted_image("hero.jpg")
    # fingerprinted_image("photos/hero.jpg")
    # Bridgetown 2.1 sets the view on `helpers` while the block runs, and
    # `asset_path` lives on that view.
    helper :fingerprinted_image do |filename|
      helpers.asset_path("images/#{filename}")
    end

    # Fingerprinted URL for a file in frontend/downloads/.
    # fingerprinted_download("guide.pdf")
    helper :fingerprinted_download do |filename|
      helpers.asset_path("downloads/#{filename}")
    end
  end
end
