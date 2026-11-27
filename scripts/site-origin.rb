# frozen_string_literal: true

# Prints the site origin used by bunny-redirects. Bridgetown 2.1 keeps it in
# config/initializers.rb. Older sites keep it in bridgetown.config.yml.
require "yaml"

url = ""
if File.exist?("bridgetown.config.yml")
  cfg = YAML.load_file("bridgetown.config.yml")
  url = cfg["url"].to_s.strip if cfg.is_a?(Hash)
end

if url.empty? && File.exist?("config/initializers.rb")
  File.read("config/initializers.rb") =~ /^\s*url\s+["']([^"']*)["']/
  url = Regexp.last_match(1).to_s.strip
end

puts url
