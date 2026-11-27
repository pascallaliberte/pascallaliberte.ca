class Builders::Sitemap < SiteBuilder
  def build
    hook :site, :post_write do |site|
      pages = site.resources.select do |resource|
        resource.output_ext == ".html" && resource.data["sitemap"] != false
      end

      urls = pages.map do |resource|
        loc = resource.absolute_url.to_s.sub(%r{(?<!:)/{2,}}, "/")
        %(    <url><loc>#{xml_escape(loc)}</loc></url>)
      end

      xml = <<~XML
        <?xml version="1.0" encoding="UTF-8"?>
        <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
        #{urls.join("\n")}
        </urlset>
      XML

      File.write(site.in_destination_dir("sitemap.xml"), xml)
    end
  end

  def xml_escape(value)
    value.to_s.gsub("&", "&amp;").gsub("<", "&lt;").gsub(">", "&gt;").gsub('"', "&quot;")
  end
end
