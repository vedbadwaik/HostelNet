# ============================================================
# UNDO SCRIPT - Restore Original Folder Names
# ============================================================

cd D:\TY\PBL\BACKEND

Write-Host "🔧 Restoring original folder structure..." -ForegroundColor Cyan
Write-Host ""

# Restore to Capital Case
if (Test-Path "src\middleware") {
    Rename-Item -Path "src\middleware" -NewName "Middleware_temp"
    Rename-Item -Path "src\Middleware_temp" -NewName "Middleware"
    Write-Host "  ✓ middleware → Middleware" -ForegroundColor Green
}

if (Test-Path "src\models") {
    Rename-Item -Path "src\models" -NewName "Models_temp"
    Rename-Item -Path "src\Models_temp" -NewName "Models"
    Write-Host "  ✓ models → Models" -ForegroundColor Green
}

if (Test-Path "src\routes") {
    Rename-Item -Path "src\routes" -NewName "Routes_temp"
    Rename-Item -Path "src\Routes_temp" -NewName "Routes"
    Write-Host "  ✓ routes → Routes" -ForegroundColor Green
}

if (Test-Path "src\services") {
    Rename-Item -Path "src\services" -NewName "Services_temp"
    Rename-Item -Path "src\Services_temp" -NewName "Services"
    Write-Host "  ✓ services → Services" -ForegroundColor Green
}

if (Test-Path "src\validation") {
    Rename-Item -Path "src\validation" -NewName "Validation_temp"
    Rename-Item -Path "src\Validation_temp" -NewName "Validation"
    Write-Host "  ✓ validation → Validation" -ForegroundColor Green
}

if (Test-Path "src\test") {
    Rename-Item -Path "src\test" -NewName "Test_temp"
    Rename-Item -Path "src\Test_temp" -NewName "Test"
    Write-Host "  ✓ test → Test" -ForegroundColor Green
}

Write-Host ""
Write-Host "✅ Folders restored to original names!" -ForegroundColor Green
Write-Host ""
Write-Host "📊 Current folder structure:" -ForegroundColor Cyan
Get-ChildItem src -Directory | ForEach-Object { Write-Host "  • $($_.Name)" -ForegroundColor White }
Write-Host ""
