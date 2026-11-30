<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>عرض الموقع</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        html, body {
            width: 100%;
            height: 100%;
            overflow: hidden;
            font-family: system-ui, -apple-system, sans-serif;
            background-color: #f4f4f9;
        }
        .iframe-container {
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
        }
        iframe {
            flex: 1;
            width: 100%;
            height: 100%;
            border: none;
        }
        .fallback-bar {
            background-color: #1e293b;
            color: #ffffff;
            padding: 8px 16px;
            font-size: 14px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .fallback-bar a {
            color: #38bdf8;
            text-decoration: none;
            font-weight: bold;
        }
        .fallback-bar a:hover {
            text-decoration: underline;
        }
    </style>
</head>
<body>

    <div class="iframe-container">
        <!-- شريط علوي للفتح المباشر في حال حظر المتصفح للإطار -->
        <div class="fallback-bar">
            <span>If the site does not appear below due to security restrictions (HTTP/HTTPS):</span>
            <a href="http://6b0d203670c14.site123.me" target="_blank" rel="noopener noreferrer">اOpen the website in a new window ↗</a>
        </div>

        <!-- إطار عرض الموقع -->
        <iframe 
            src="http://6b0d203670c14.site123.me" 
            title="عرض الموقع الخارجي"
            allowfullscreen>
        </iframe>
    </div>

</body>
</html>