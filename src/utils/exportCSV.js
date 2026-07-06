export const exportToCSV = (data, filename = "report.csv") => {
  if (!data || data.length === 0) return;

  const headers = Object.keys(data[0]).join(",");

  const rows = data.map((item) =>
    Object.values(item).join(",")
  );

  const csv = [headers, ...rows].join("\n");

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;",
  });

  const link = document.createElement("a");

  const url = URL.createObjectURL(blob);

  link.href = url;

  link.download = filename;

  link.click();

  URL.revokeObjectURL(url);
};