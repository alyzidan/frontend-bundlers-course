#!/usr/bin/env zsh

set -e

# function: create dir if not exists
create_dir() {
  if [ ! -d "$1" ]; then
    mkdir -p "$1"
    echo "📁 created dir: $1"
  else
    echo "⏭️  skipped dir (exists): $1"
  fi
}

# function: create file if not exists
create_file() {
  if [ ! -f "$1" ]; then
    touch "$1"
    echo "📄 created file: $1"
  else
    echo "⏭️  skipped file (exists): $1"
  fi
}

echo "🚀 Creating project structure in current directory..."

# src structure
create_dir "src"
create_dir "src/components/charts"
create_dir "src/components/tables"
create_dir "src/components/cards"
create_dir "src/components/layout"

create_dir "src/pages"
create_dir "src/store"
create_dir "src/hooks"
create_dir "src/api"
create_dir "src/i18n"
create_dir "src/types"
create_dir "src/utils"

# public
create_dir "public"

# configs
create_dir "configs"

# files - src root
create_file "src/main.tsx"
create_file "src/App.tsx"
create_file "src/index.css"

# pages
create_file "src/pages/Dashboard.tsx"
create_file "src/pages/Analytics.tsx"
create_file "src/pages/Reports.tsx"
create_file "src/pages/Settings.tsx"

# public
create_file "public/index.html"

# configs
create_file "configs/webpack.config.js"
create_file "configs/vite.config.ts"
create_file "configs/rollup.config.js"

# root files
create_file "tsconfig.json"
create_file "tsconfig.node.json"
create_file "package.json"
create_file ".gitignore"

echo "✅ Done."