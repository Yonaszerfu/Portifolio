param(
  [int]$Port = 8080,
  [string]$Root = (Join-Path (Split-Path -Parent $PSScriptRoot) "html-css-js")
)

$Root = [System.IO.Path]::GetFullPath($Root)
if (-not (Test-Path -LiteralPath $Root -PathType Container)) {
  Write-Output "SERVE_ERROR: Site root not found: $Root"
  exit 1
}

$url = "http://localhost:$Port/"
Write-Output "Starting localhost server on $url"
[Console]::Out.Flush()

# If port is already serving, report ready so preLaunchTask succeeds cleanly
try {
  $probe = New-Object System.Net.Sockets.TcpClient
  $iar = $probe.BeginConnect("127.0.0.1", $Port, $null, $null)
  if ($iar.AsyncWaitHandle.WaitOne(250, $false) -and $probe.Connected) {
    $probe.EndConnect($iar)
    $probe.Close()
    Write-Output "Server ready at $url serving $Root"
    [Console]::Out.Flush()
    exit 0
  }
  $probe.Close()
} catch {}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($url)
try {
  $listener.Start()
} catch {
  Write-Output "SERVE_ERROR: Failed to listen on $url ($($_.Exception.Message))"
  exit 1
}

$mime = @{
  ".html"  = "text/html; charset=utf-8"
  ".css"   = "text/css; charset=utf-8"
  ".js"    = "application/javascript; charset=utf-8"
  ".mjs"   = "application/javascript; charset=utf-8"
  ".json"  = "application/json; charset=utf-8"
  ".svg"   = "image/svg+xml"
  ".png"   = "image/png"
  ".jpg"   = "image/jpeg"
  ".jpeg"  = "image/jpeg"
  ".webp"  = "image/webp"
  ".gif"   = "image/gif"
  ".ico"   = "image/x-icon"
  ".pdf"   = "application/pdf"
  ".woff"  = "font/woff"
  ".woff2" = "font/woff2"
  ".txt"   = "text/plain; charset=utf-8"
}

Write-Output "Server ready at $url serving $Root"
[Console]::Out.Flush()

try {
  while ($listener.IsListening) {
    try {
      $ctx = $listener.GetContext()
    } catch {
      break
    }
    try {
      $reqPath = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath)
      if ($reqPath -eq "/" -or [string]::IsNullOrWhiteSpace($reqPath)) {
        $reqPath = "/index.html"
      }
      $rel = $reqPath.TrimStart('/').Replace('/', '\')
      $full = [System.IO.Path]::GetFullPath((Join-Path $Root $rel))

      if ($full.StartsWith($Root, [System.StringComparison]::OrdinalIgnoreCase) -and (Test-Path -LiteralPath $full -PathType Container)) {
        $full = Join-Path $full "index.html"
      }

      if ($full.StartsWith($Root, [System.StringComparison]::OrdinalIgnoreCase) -and (Test-Path -LiteralPath $full -PathType Leaf)) {
        $ext = [System.IO.Path]::GetExtension($full).ToLowerInvariant()
        $ct = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { "application/octet-stream" }
        $bytes = [System.IO.File]::ReadAllBytes($full)
        $ctx.Response.StatusCode = 200
        $ctx.Response.ContentType = $ct
        $ctx.Response.Headers["Cache-Control"] = "no-store"
        $ctx.Response.ContentLength64 = $bytes.Length
        $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
      } elseif ($reqPath -eq "/favicon.ico") {
        $ctx.Response.StatusCode = 204
      } else {
        $ctx.Response.StatusCode = 404
        $notFound = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
        $ctx.Response.ContentType = "text/plain; charset=utf-8"
        $ctx.Response.ContentLength64 = $notFound.Length
        $ctx.Response.OutputStream.Write($notFound, 0, $notFound.Length)
      }
    } catch {
      try { $ctx.Response.StatusCode = 500 } catch {}
    } finally {
      try { $ctx.Response.Close() } catch {}
    }
  }
} finally {
  if ($listener.IsListening) { $listener.Stop() }
  $listener.Close()
}
