function Contact() {
  const statusCodes = [200, 404, 500, 403, 401, 400, 418, 429, 503, 502, 504, , 308, 301, 302, 303, 304, 305, 306, 307, 308, 400, 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 417, 418, 421, 422, 423, 424, 425, 426, 428, 429, 431, 451];

  return (
    <main>
      <h1>HTTP Cats</h1>
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
        {statusCodes.map((code) => (
          <figure key={code}>
            <figcaption>HTTP {code}</figcaption>
            <img
              src={`https://http.cat/${code}`}
              alt={`Cat illustrating HTTP ${code}`}
              style={{ width: "260px", maxWidth: "100%" }}
            />
          </figure>
        ))}
      </div>
    </main>
  )
}

export default Contact
