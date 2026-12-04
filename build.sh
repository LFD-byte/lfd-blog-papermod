#!/usr/bin/env bash
# 在 Vercel 上构建本博客（参考 Hugo 官方文档 host-on-vercel 的脚本，按本站需要精简）。
set -euo pipefail

# 升级 Hugo 时改这里（PaperMod 要求 >= 0.158）
HUGO_VERSION=0.171.0
# 构建时区，影响文章日期的显示与"未来文章"的判断
export TZ=Asia/Dubai
export HUGO_CACHEDIR="${PWD}/.vercel/cache/hugo"

tmp_dir=$(mktemp -d)
trap 'rm -rf "${tmp_dir}"' EXIT

echo "Installing Hugo ${HUGO_VERSION}..."
curl -sfL --output-dir "${tmp_dir}" -O "https://github.com/gohugoio/hugo/releases/download/v${HUGO_VERSION}/hugo_extended_${HUGO_VERSION}_linux-amd64.tar.gz"
mkdir -p "${HOME}/.local/hugo"
tar -C "${HOME}/.local/hugo" -xf "${tmp_dir}/hugo_extended_${HUGO_VERSION}_linux-amd64.tar.gz"
export PATH="${HOME}/.local/hugo:${PATH}"
hugo version

# 拉取 PaperMod 主题（git submodule）
if [[ -f .gitmodules ]]; then
  echo "Initializing Git submodules..."
  git submodule update --init --recursive
fi

# baseURL：正式环境用项目的正式域名，预览环境用本次部署的地址；
# 都取不到时回退到 hugo.yaml 里的 baseURL。
base_url_args=()
if [[ "${VERCEL_ENV:-}" == "production" && -n "${VERCEL_PROJECT_PRODUCTION_URL:-}" ]]; then
  base_url_args=(--baseURL "https://${VERCEL_PROJECT_PRODUCTION_URL}/")
elif [[ -n "${VERCEL_URL:-}" ]]; then
  base_url_args=(--baseURL "https://${VERCEL_URL}/")
fi

echo "Building the project..."
hugo build --gc --minify ${base_url_args[@]+"${base_url_args[@]}"}
