import type { AdminRegistrationDetail } from "@spmb/shared";

function esc(value?: string | null): string {
  const str = value?.trim() || "-";
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function row(label: string, value?: string | null): string {
  return `<tr><td class="lbl">${esc(label)}</td><td class="val">${esc(value)}</td></tr>`;
}

export function printRegistrationSheet(
  detail: AdminRegistrationDetail,
  academicYear = "2027/2028"
): void {
  const pasFoto = detail.adminDocuments.find(
    (d) => d.key === "pasFoto" && d.signedUrl
  );

  const docsRows = detail.adminDocuments
    .map(
      (doc) =>
        `<tr><td>${esc(doc.label)}</td><td>${esc(doc.fileName ?? "Belum diunggah")}</td><td>${esc(doc.statusLabel)}</td></tr>`
    )
    .join("");

  const html = `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <title>Formulir SPMB - ${esc(detail.registrationNumber)}</title>
  <style>
    @page { size: A4; margin: 16mm; }
    * { box-sizing: border-box; font-family: Arial, Helvetica, sans-serif; color: #0f172a; }
    body { margin: 0; font-size: 11.5px; line-height: 1.45; }
    .head { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #003696; padding-bottom: 10px; margin-bottom: 14px; }
    .school h1 { margin: 0; font-size: 16px; color: #003696; }
    .school p { margin: 2px 0 0; font-size: 10.5px; color: #475569; }
    .photo { width: 76px; height: 96px; border: 1px solid #cbd5e1; border-radius: 6px; object-fit: cover; }
    .meta { display: flex; justify-content: space-between; background: #f5f7fb; padding: 8px 12px; border-radius: 6px; margin-bottom: 14px; font-size: 11px; }
    h2 { font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; color: #003696; margin: 14px 0 6px; border-bottom: 1px solid #e2e8f0; padding-bottom: 3px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 8px; }
    td, th { padding: 4px 6px; vertical-align: top; border-bottom: 1px solid #f1f5f9; text-align: left; }
    th { font-size: 10.5px; color: #475569; background: #f8fafc; }
    td.lbl { width: 34%; color: #475569; font-weight: 600; }
    td.val { font-weight: 500; }
    .sign { display: flex; justify-content: space-between; margin-top: 28px; text-align: center; font-size: 11px; }
    .sign div { width: 42%; }
    .sign .space { height: 54px; }
  </style>
</head>
<body>
  <div class="head">
    <div class="school">
      <h1>SD MY DOLPHIN CHRISTIAN SCHOOL</h1>
      <p>Jl. Selat Malaka III Gg. Selat Sunda IV No. 9, Kec. Panjang, Kota Bandar Lampung</p>
      <p><strong>Bukti &amp; Ringkasan Pendaftaran SPMB TA ${esc(academicYear)}</strong></p>
    </div>
    ${pasFoto?.signedUrl ? `<img class="photo" src="${esc(pasFoto.signedUrl)}" alt="Pas Foto" />` : ""}
  </div>

  <div class="meta">
    <div><strong>No. Registrasi:</strong> ${esc(detail.registrationNumber)}</div>
    <div><strong>Status:</strong> ${esc(detail.status)}</div>
    <div><strong>Tanggal Daftar:</strong> ${esc(detail.registrationDate)}</div>
  </div>

  <h2>A. Biodata Calon Siswa</h2>
  <table>
    ${row("Jenis Pendaftaran", detail.jenisPendaftaran)}
    ${row("Nama Lengkap", detail.namaLengkap)}
    ${row("Nama Panggilan", detail.namaPanggilan)}
    ${row("Jenis Kelamin", detail.jenisKelamin)}
    ${row("Tempat, Tanggal Lahir", `${detail.tempatLahir ?? "-"}, ${detail.tanggalLahir ?? "-"}`)}
    ${row("Agama / Gol. Darah", `${detail.agama ?? "-"} / ${detail.golonganDarah}`)}
    ${row("Alamat Siswa", detail.alamatSiswa)}
    ${row("Sekolah Asal", detail.sekolahAsal)}
    ${row("Program Minat", detail.programMinat.length > 0 ? detail.programMinat.join(", ") : "-")}
  </table>

  <h2>B. Data Orang Tua / Wali</h2>
  <table>
    ${row("Nama / Pekerjaan Ayah", `${detail.namaAyah ?? "-"} (${detail.pekerjaanAyah || "-"})`)}
    ${row("Nama / Pekerjaan Ibu", `${detail.namaIbu ?? "-"} (${detail.pekerjaanIbu || "-"})`)}
    ${row("WhatsApp Aktif", detail.noHpWhatsapp ?? detail.whatsapp)}
    ${row("Email Orang Tua", detail.emailOrangTua)}
    ${row("Alamat Orang Tua", detail.alamatOrangTua)}
  </table>

  <h2>C. Status Berkas &amp; Keputusan Panitia</h2>
  <table>
    <thead><tr><th>Berkas</th><th>Nama File</th><th>Status</th></tr></thead>
    <tbody>${docsRows}</tbody>
  </table>
  <table>
    ${row("NIS", detail.rawNis)}
    ${row("Tanggal Masuk", detail.rawEntryDate)}
    ${row("Catatan Panitia", detail.committeeNote)}
  </table>

  <div class="sign">
    <div>
      <p>Orang Tua / Wali Murid</p>
      <div class="space"></div>
      <p>( ________________________ )</p>
    </div>
    <div>
      <p>Panitia SPMB SD My Dolphin</p>
      <div class="space"></div>
      <p>( ________________________ )</p>
    </div>
  </div>
</body>
</html>`;

  const printWin = window.open("", "_blank", "width=840,height=960");
  if (!printWin) return;
  printWin.document.open();
  printWin.document.write(html);
  printWin.document.close();
  printWin.focus();
  window.setTimeout(() => {
    printWin.print();
  }, 300);
}
