# Restringe .tokens.json e .env apenas ao seu usuário do Windows.
# Execute uma vez, na pasta backend:  powershell -ExecutionPolicy Bypass -File proteger-tokens-windows.ps1
foreach ($arquivo in @(".tokens.json", ".env")) {
  if (Test-Path $arquivo) {
    icacls $arquivo /inheritance:r /grant:r "$env:USERNAME:(R,W)" | Out-Null
    Write-Host "$arquivo protegido: acesso somente para $env:USERNAME"
  }
}
