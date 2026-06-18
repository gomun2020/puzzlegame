$listener = New-Object System.Net.HttpListener;
$listener.Prefixes.Add("http://localhost:8000/");
try {
    $listener.Start();
    Write-Host "Server started at http://localhost:8000/";
    while ($listener.IsListening) {
        $context = $listener.GetContext();
        $request = $context.Request;
        $response = $context.Response;
        $urlPath = $request.Url.LocalPath;
        if ($urlPath -eq "/") { $urlPath = "/index.html" }
        $filePath = Join-Path (Get-Location) $urlPath;
        if (Test-Path $filePath -PathType Leaf) {
            $bytes = [System.IO.File]::ReadAllBytes($filePath);
            $response.ContentLength64 = $bytes.Length;
            if ($filePath.EndsWith(".html")) { $response.ContentType = "text/html; charset=utf-8" }
            elseif ($filePath.EndsWith(".js")) { $response.ContentType = "application/javascript; charset=utf-8" }
            elseif ($filePath.EndsWith(".css")) { $response.ContentType = "text/css; charset=utf-8" }
            $response.OutputStream.Write($bytes, 0, $bytes.Length);
        } else {
            $response.StatusCode = 404;
        }
        $response.Close();
    }
} finally {
    $listener.Stop();
}
