function TableEmbed({ headers, rows }) {
  
  return (
    <div class="bg-white shadow-xl rounded-lg px-4 py-8 w-full mb-4">
      <div class="bg-blue-100 p-4 overflow-auto ">
        <h3 class="text-center font-bold text-xl">Data Table</h3>
        <table class="border-collapse">
          <thead>
            <tr>
              {headers.map((h, i) => (
                <th key={i} style={{ border: "1px solid #ccc", padding: 8 }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {r.map((cell, j) => (
                  <td key={j} style={{ border: "1px solid #ccc", padding: 8 }}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TableEmbed;
