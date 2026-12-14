import Link from "next/link";

export default function NotFound() {
  return <main className="not-found section-wrap"><span className="section-index">404 / NOT FOUND</span><h1>Page not found<span className="period">.</span></h1><p>Halaman yang Anda cari tidak tersedia.</p><Link className="button button--primary" href="/">Kembali ke beranda</Link></main>;
}
