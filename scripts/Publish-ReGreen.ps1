# Run from a network-connected PowerShell session with Git and GitHub CLI installed.
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath (Join-Path $PSScriptRoot '../releases')
function Invoke-CheckedCommand {
    param([string]$Program, [string[]]$Arguments)
    & $Program @Arguments
    if ($LASTEXITCODE -ne 0) { throw "$Program failed. See the output above." }
}
$owner = 'clover192882-cmyk'
$login = gh api user --jq .login
if ($LASTEXITCODE -ne 0 -or $login -ne $owner) { throw "Sign in to GitHub CLI as $owner using gh auth login." }
$source = "$owner/Re-Green"
$web = "$owner/regreen-play"
$work = Join-Path ([IO.Path]::GetTempPath()) ('regreen-' + [guid]::NewGuid())
Invoke-CheckedCommand git @('clone','--origin','bundle','--branch','main','Re-Green.bundle',$work)
$commit = git -C $work rev-parse HEAD
$existing = gh repo list $owner --limit 1000 --json nameWithOwner --jq '.[].nameWithOwner'
if ($LASTEXITCODE -ne 0) { throw 'Could not check repositories.' }
if ($existing -contains $source) {
    $remote = gh api "repos/$source/commits/main" --jq .sha
    if ($remote -ne $commit) { throw "Existing repository $source differs from this release. No changes made." }
} else {
    Invoke-CheckedCommand gh @('repo','create',$source,'--private','--source',$work,'--remote','origin','--push')
}
if ($existing -contains $web) { throw "Existing repository $web will not be overwritten." }
$site = Join-Path $work 'publish'
Expand-Archive -LiteralPath 'Re-Green-play.zip' -DestinationPath $site
if (!(Test-Path "$site/index.html")) { throw 'Missing game entry point.' }
Invoke-CheckedCommand git @('init','-b','main',$site)
Invoke-CheckedCommand git @('-C',$site,'add','--','index.html','assets')
Invoke-CheckedCommand git @('-C',$site,'-c',"user.name=$owner",'-c',"user.email=237137358+$owner@users.noreply.github.com",'commit','-m','Publish Re:Green')
Invoke-CheckedCommand gh @('repo','create',$web,'--public','--source',$site,'--remote','origin','--push')
'{"source":{"branch":"main","path":"/"}}' | gh api --method POST "repos/$web/pages" --input - --jq .html_url
if ($LASTEXITCODE -ne 0) { throw "Enable GitHub Pages from main / root at https://github.com/$web/settings/pages" }
Write-Output "GitHub Pages deployment requested. Check https://github.com/$web/settings/pages for build status."
