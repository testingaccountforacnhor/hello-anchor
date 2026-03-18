app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <script src="https://cdn.tailwindcss.com"></script>
        <title>Anchor + Cloud Run</title>
    </head>
    <body class="bg-slate-900 text-white flex items-center justify-center h-screen">
        <div class="text-center p-8 bg-slate-800 rounded-lg shadow-xl border border-blue-500/50">
            <h1 class="text-4xl font-bold mb-4 text-blue-400">Ship Faster.</h1>
            <p class="text-slate-400 mb-6 text-lg">Your Express app is live on Google Cloud Run via Anchor.</p>
            <div class="flex gap-4 justify-center">
                <span class="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm border border-green-500/50">Status: Online</span>
                <span class="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm border border-blue-500/50">Port: ${port}</span>
            </div>
        </div>
    </body>
    </html>
  `);
});
