import { redirect } from "next/navigation";

export default function CekStatusRedirectPage() {
  redirect("/spmb?tab=cek-status");
}
