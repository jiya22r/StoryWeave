$headers = @{
    "Content-Type" = "application/json"
}

$body = @{
    theme = "ghost and girl"
    ageGroup = "children 6-10"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "http://localhost:5000/api/story/generate" -Method Post -Headers $headers -Body $body
    Write-Host "✅ SUCCESS! Demo mode is working!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Story preview:" -ForegroundColor Cyan
    Write-Host $response.scene.Substring(0, [Math]::Min(200, $response.scene.Length)) -ForegroundColor White
    Write-Host "..."
    Write-Host ""
    Write-Host "Choices:" -ForegroundColor Cyan
    $response.choices | ForEach-Object { Write-Host "  - $($_.text)" -ForegroundColor Yellow }
} catch {
    Write-Host "❌ ERROR: $($_.Exception.Message)" -ForegroundColor Red
}
