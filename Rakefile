require "bridgetown"

Bridgetown.load_tasks

Dir.glob("lib/tasks/*.rake").each { |r| import r }

# Run rake without specifying any command to execute a deploy build by default.
task default: :deploy

#
# Standard set of tasks, which you can customize if you wish:
#
desc "Build the Bridgetown site for deployment"
task :deploy => [:clean, "frontend:build"] do
  Bridgetown::Commands::Build.start
end

desc "Build the site in a test environment"
task :test do
  ENV["BRIDGETOWN_ENV"] = "test"
  Bridgetown::Commands::Build.start
end

desc "Runs the clean command"
task :clean do
  Bridgetown::Commands::Clean.start
end

namespace :frontend do
  desc "Build the frontend with esbuild for deployment"
  task :build do
    sh "npm run esbuild"
  end

  desc "Watch the frontend with esbuild during development"
  task :dev do
    sh "npm run esbuild-dev"
  rescue Interrupt
  end
end

#
# Add your own Rake tasks here! You can use `environment` as a prerequisite
# in order to write automations or other commands requiring a loaded site.
#
# task :my_task => :environment do
#   puts site.root_dir
#   automation do
#     say_status :rake, "I'm a Rake tast =) #{site.config.url}"
#   end
# end

# --- bridgetown-template bunny deploy ---
require "fileutils"

# Publish with bin/deploy (or `rake deploy:bunny`). The stock `rake deploy`
# task stays a local build. bunny.jsonc calls `rake build:deploy`.
DEPLOY_DIR = "tmp/deploy"
DEV_MANIFEST = ".bridgetown-cache/frontend-bundling/manifest.json"
DEV_MANIFEST_BACKUP = "tmp/manifest.dev.json"

desc "Publish this site to Bunny Sites"
task "deploy:bunny" do
  sh "bin/deploy"
end

desc "Production build into #{DEPLOY_DIR}, leaving the dev server's output/ alone"
task "build:deploy" do
  ENV["BRIDGETOWN_ENV"] = "production"
  ENV["BRIDGETOWN_DESTINATION"] = DEPLOY_DIR
  FileUtils.mkdir_p("tmp")
  FileUtils.rm_rf(DEPLOY_DIR)

  manifest_backed_up = File.exist?(DEV_MANIFEST)
  FileUtils.cp(DEV_MANIFEST, DEV_MANIFEST_BACKUP) if manifest_backed_up
  begin
    sh "npm run esbuild"
    Bridgetown::Commands::Build.start(["-d", DEPLOY_DIR])
    FileUtils.rm_f(File.join(DEPLOY_DIR, "_redirects"))
  ensure
    if manifest_backed_up && File.exist?(DEV_MANIFEST_BACKUP)
      FileUtils.mv(DEV_MANIFEST_BACKUP, DEV_MANIFEST)
    end
  end
end
# --- end bridgetown-template bunny deploy ---
