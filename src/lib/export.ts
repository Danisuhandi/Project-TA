import * as XLSX from "xlsx";

export interface ExportPendaftarRow {
  "Kode Pendaftaran": string;
  "Nama Lengkap": string;
  NIK: string;
  "Tempat, Tanggal Lahir": string;
  "Jenis Kelamin": string;
  "Nama Ayah": string;
  "Nama Ibu": string;
  "No. WhatsApp": string;
  "Asal TK": string;
  "Tahun Ajaran": string;
  "Status Pendaftaran": string;
  "Catatan Tata Usaha": string;
}

export function buildPendaftarExcelBuffer(rows: ExportPendaftarRow[]): Uint8Array {
  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Data Pendaftar SPMB");

  const buffer = XLSX.write(workbook, {
    type: "buffer",
    bookType: "xlsx",
  }) as Uint8Array;

  return buffer;
}

export function downloadPendaftarExcelClient(
  rows: ExportPendaftarRow[],
  filename = "laporan-pendaftar-spmb-my-dolphin.xlsx"
): void {
  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Data Pendaftar");
  XLSX.writeFile(workbook, filename);
}
