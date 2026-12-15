(() => {
  const manifest = {"Build/WebGL.data.unityweb": {"parts": ["Build/WebGL.data.unityweb.part000", "Build/WebGL.data.unityweb.part001", "Build/WebGL.data.unityweb.part002", "Build/WebGL.data.unityweb.part003", "Build/WebGL.data.unityweb.part004", "Build/WebGL.data.unityweb.part005", "Build/WebGL.data.unityweb.part006", "Build/WebGL.data.unityweb.part007", "Build/WebGL.data.unityweb.part008", "Build/WebGL.data.unityweb.part009", "Build/WebGL.data.unityweb.part010", "Build/WebGL.data.unityweb.part011", "Build/WebGL.data.unityweb.part012", "Build/WebGL.data.unityweb.part013", "Build/WebGL.data.unityweb.part014", "Build/WebGL.data.unityweb.part015", "Build/WebGL.data.unityweb.part016", "Build/WebGL.data.unityweb.part017", "Build/WebGL.data.unityweb.part018", "Build/WebGL.data.unityweb.part019", "Build/WebGL.data.unityweb.part020", "Build/WebGL.data.unityweb.part021", "Build/WebGL.data.unityweb.part022", "Build/WebGL.data.unityweb.part023", "Build/WebGL.data.unityweb.part024", "Build/WebGL.data.unityweb.part025", "Build/WebGL.data.unityweb.part026", "Build/WebGL.data.unityweb.part027", "Build/WebGL.data.unityweb.part028", "Build/WebGL.data.unityweb.part029", "Build/WebGL.data.unityweb.part030", "Build/WebGL.data.unityweb.part031", "Build/WebGL.data.unityweb.part032", "Build/WebGL.data.unityweb.part033", "Build/WebGL.data.unityweb.part034", "Build/WebGL.data.unityweb.part035", "Build/WebGL.data.unityweb.part036", "Build/WebGL.data.unityweb.part037", "Build/WebGL.data.unityweb.part038", "Build/WebGL.data.unityweb.part039", "Build/WebGL.data.unityweb.part040"], "size": 1019510535, "sha256": "f003a7886b396223d6cf628b82230a990ef6008a09f3af8eef213a0648571773"}};
  const originalFetch = window.fetch.bind(window);
  window.fetch = async function(input, options) {
    const url = new URL(typeof input === 'string' ? input : input.url, document.baseURI);
    const key = Object.keys(manifest).find(key => url.href === new URL(key, document.baseURI).href);
    if (!key) return originalFetch(input, options);
    const item = manifest[key];
    let reader;
    let index = 0;
    const stream = new ReadableStream({
      async pull(controller) {
        try {
          while (true) {
            if (!reader) {
              if (index === item.parts.length) { controller.close(); return; }
              const response = await originalFetch(new URL(item.parts[index++], document.baseURI), options);
              if (!response.ok) throw new Error('Game download failed: HTTP ' + response.status);
              reader = response.body.getReader();
            }
            const result = await reader.read();
            if (result.done) { reader.releaseLock(); reader = null; continue; }
            controller.enqueue(result.value);
            return;
          }
        } catch (error) { controller.error(error); }
      },
      cancel(reason) { if (reader) return reader.cancel(reason); }
    });
    return new Response(stream, {status: 200, headers: {
      'Content-Type': 'application/octet-stream', 'Content-Length': String(item.size)
    }});
  };
})();
