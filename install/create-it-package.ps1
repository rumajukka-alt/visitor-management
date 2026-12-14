$ErrorActionPreference = 'Stop'

$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$Version = (Get-Content (Join-Path $RepoRoot 'VERSION') -Raw).Trim()
$ReleaseDir = Join-Path $RepoRoot 'releases'
$StageParent = Join-Path ([System.IO.Path]::GetTempPath()) "visitor-management-$([guid]::NewGuid())"
$PackageRoot = Join-Path $StageParent "visitor-management-$Version-debian13-it"
$ArchivePath = Join-Path $ReleaseDir "visitor-management-$Version-debian13-it.zip"

function Copy-TreeWithoutDevelopmentFiles {
    param(
        [Parameter(Mandatory = $true)][string]$Source,
        [Parameter(Mandatory = $true)][string]$Destination
    )

    $SourceRoot = (Resolve-Path $Source).Path
    foreach ($Item in Get-ChildItem -LiteralPath $SourceRoot -Force -Recurse) {
        $RelativePath = $Item.FullName.Substring($SourceRoot.Length).TrimStart('\')
        $Parts = $RelativePath -split '\\'
        if ($Parts -contains 'node_modules' -or
            $Parts -contains '__pycache__' -or
            $Parts -contains '.git' -or
            $Parts -contains '.pytest_cache' -or
            $Parts -contains 'test-results' -or
            $Item.Name -like '.env*' -or
            $Item.Name -eq '.DS_Store') {
            continue
        }

        $Target = Join-Path $Destination $RelativePath
        if ($Item.PSIsContainer) {
            New-Item -ItemType Directory -Force -Path $Target | Out-Null
        }
        else {
            New-Item -ItemType Directory -Force -Path (Split-Path $Target) | Out-Null
            Copy-Item -LiteralPath $Item.FullName -Destination $Target
        }
    }
}

try {
    New-Item -ItemType Directory -Force -Path $PackageRoot, $ReleaseDir | Out-Null

    foreach ($App in 'visitor-kiosk', 'host-portal') {
        $AppPath = Join-Path $RepoRoot "apps\$App"
        Push-Location $AppPath
        try {
            npm ci
            npm run build
        }
        finally {
            Pop-Location
        }
    }

    foreach ($Directory in 'backend', 'packages', 'install', 'infrastructure\nginx') {
        Copy-TreeWithoutDevelopmentFiles `
            -Source (Join-Path $RepoRoot $Directory) `
            -Destination (Join-Path $PackageRoot $Directory)
    }
    foreach ($Directory in 'database\alembic', 'database\schema') {
        Copy-TreeWithoutDevelopmentFiles `
            -Source (Join-Path $RepoRoot $Directory) `
            -Destination (Join-Path $PackageRoot $Directory)
    }
    foreach ($App in 'visitor-kiosk', 'host-portal') {
        $AppPath = Join-Path $RepoRoot "apps\$App"
        $AppDestination = Join-Path $PackageRoot "apps\$App"
        New-Item -ItemType Directory -Force -Path $AppDestination | Out-Null
        foreach ($Path in 'src', 'public') {
            Copy-TreeWithoutDevelopmentFiles `
                -Source (Join-Path $AppPath $Path) `
                -Destination (Join-Path $AppDestination $Path)
        }
        foreach ($File in 'index.html', 'package.json', 'package-lock.json', 'vite.config.js') {
            Copy-Item -LiteralPath (Join-Path $AppPath $File) -Destination $AppDestination
        }
        Copy-TreeWithoutDevelopmentFiles `
            -Source (Join-Path $AppPath 'dist') `
            -Destination (Join-Path $AppDestination 'dist')
    }

    foreach ($File in 'alembic.ini', 'requirements.txt', 'VERSION') {
        Copy-Item -LiteralPath (Join-Path $RepoRoot $File) -Destination $PackageRoot
    }
    Copy-Item -LiteralPath (Join-Path $RepoRoot 'docs\INSTALL.md') `
        -Destination (Join-Path $PackageRoot 'INSTALL.md')
    Copy-Item -LiteralPath (Join-Path $RepoRoot 'docs\architecture\IT_HANDOVER.md') `
        -Destination (Join-Path $PackageRoot 'IT_HANDOVER.md')
    Copy-Item -LiteralPath (Join-Path $RepoRoot 'docs\architecture\PRODUCTION_ARCHITECTURE_DEBIAN13.md') `
        -Destination (Join-Path $PackageRoot 'PRODUCTION_ARCHITECTURE_DEBIAN13.md')

    if (Test-Path $ArchivePath) {
        Remove-Item -LiteralPath $ArchivePath
    }
    Compress-Archive -Path (Join-Path $PackageRoot '*') -DestinationPath $ArchivePath
    Write-Output "IT package created: $ArchivePath"
}
finally {
    if (Test-Path $StageParent) {
        Remove-Item -LiteralPath $StageParent -Recurse -Force
    }
}
