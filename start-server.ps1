$ErrorActionPreference = "Stop"
$root = [System.IO.Path]::GetFullPath($PSScriptRoot)
$rootPrefix = $root.TrimEnd([System.IO.Path]::DirectorySeparatorChar) + [System.IO.Path]::DirectorySeparatorChar
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://127.0.0.1:8000/")

try {
  $listener.Start()
} catch {
  Write-Error "Could not start the local server at http://127.0.0.1:8000/. Port 8000 may already be in use. $($_.Exception.Message)"
  exit 1
}

Write-Host "Serving $root at http://127.0.0.1:8000/"
Write-Host "Press Ctrl+C to stop the server."
Start-Process "http://127.0.0.1:8000/"

$contentTypes = @{
  ".css" = "text/css; charset=utf-8"
  ".html" = "text/html; charset=utf-8"
  ".js" = "text/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg" = "image/svg+xml"
  ".webp" = "image/webp"
  ".png" = "image/png"
  ".jpg" = "image/jpeg"
  ".jpeg" = "image/jpeg"
}

try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $response = $context.Response

    try {
      if ($context.Request.HttpMethod -ne "GET" -and $context.Request.HttpMethod -ne "HEAD") {
        $response.StatusCode = 405
        $body = [System.Text.Encoding]::UTF8.GetBytes("Method not allowed.")
      } else {
        $relativePath = [Uri]::UnescapeDataString($context.Request.Url.AbsolutePath.TrimStart("/"))
        if ([string]::IsNullOrWhiteSpace($relativePath)) {
          $relativePath = "index.html"
        }

        $filePath = [System.IO.Path]::GetFullPath([System.IO.Path]::Combine($root, $relativePath))
        if (-not $filePath.StartsWith($rootPrefix, [System.StringComparison]::OrdinalIgnoreCase) -and $filePath -ne $root) {
          $response.StatusCode = 403
          $body = [System.Text.Encoding]::UTF8.GetBytes("Forbidden.")
        } elseif (-not [System.IO.File]::Exists($filePath)) {
          $response.StatusCode = 404
          $body = [System.Text.Encoding]::UTF8.GetBytes("Not found.")
        } else {
          $body = [System.IO.File]::ReadAllBytes($filePath)
          $response.StatusCode = 200
          $extension = [System.IO.Path]::GetExtension($filePath).ToLowerInvariant()
          if ($contentTypes.ContainsKey($extension)) {
            $response.ContentType = $contentTypes[$extension]
          } else {
            $response.ContentType = "application/octet-stream"
          }
          $response.Headers["Cache-Control"] = "no-cache"
        }
      }

      $response.ContentLength64 = $body.Length
      if ($context.Request.HttpMethod -ne "HEAD") {
        $response.OutputStream.Write($body, 0, $body.Length)
      }
    } catch {
      Write-Warning "Request failed: $($_.Exception.Message)"
      $response.StatusCode = 500
      $body = [System.Text.Encoding]::UTF8.GetBytes("Server error.")
      $response.ContentLength64 = $body.Length
      $response.OutputStream.Write($body, 0, $body.Length)
    } finally {
      $response.Close()
    }
  }
} finally {
  $listener.Stop()
  $listener.Close()
}
