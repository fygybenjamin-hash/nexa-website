# Vérifie que le footer contient les vrais liens réseaux dans le build
$html = Get-Content ".next\server\app\index.html" -Raw -ErrorAction Stop
if ($html -match 'href="https://www\.linkedin\.com/company/nexa-performance-consulting"') {
  Write-Host "OK LinkedIn"
} else {
  Write-Host "ERREUR: LinkedIn absent du build"
  exit 1
}
if ($html -match 'href="https://www\.facebook\.com/profile\.php\?id=61590243485330"') {
  Write-Host "OK Facebook"
} else {
  Write-Host "ERREUR: Facebook absent du build"
  exit 1
}
if ($html -match 'href="#"') {
  Write-Host "ATTENTION: href=# encore present dans index.html"
}
Write-Host "Verification terminee."
