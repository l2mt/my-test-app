# Fix Android Emulator window position/scale on Windows.
param(
  [string]$AvdName = "Pixel_7a_API_36",
  [double]$Scale = 0.75,
  [int]$X = 0,
  [int]$Y = 0
)

$ini = Join-Path $env:USERPROFILE ".android\avd\$AvdName.avd\emulator-user.ini"
if (!(Test-Path $ini)) {
  Write-Error "No se encontró el AVD '$AvdName' en $ini"
  exit 1
}

# Ensure the emulator is closed before editing.
attrib -R $ini
$content = Get-Content $ini
$content = $content -replace '^window\.x\s*=.*', "window.x = $X"
$content = $content -replace '^window\.y\s*=.*', "window.y = $Y"
if ($content -match '^window\.scale') {
  $content = $content -replace '^window\.scale\s*=.*', "window.scale = $Scale"
} else {
  $content += "window.scale = $Scale"
}
Set-Content -Path $ini -Value $content
attrib +R $ini

Write-Host "Listo: $ini actualizado y marcado como solo lectura."
Write-Host "Si necesitas abrirlo con parámetros:"
Write-Host "emulator -avd $AvdName -scale $Scale -window-x $X -window-y $Y"
