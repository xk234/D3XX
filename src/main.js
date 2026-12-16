import { d3xxDecryptBytes } from "./legacy/crypto-v1.js";
import "./style.css";
const $ = (id) => document.getElementById(id);
let restored = null;
let restoredName = "decrypted.bin";
let restoredMime = "application/octet-stream";
const decoder = new TextDecoder();
function status(message, error = false) { $("status").textContent = message; $("status").classList.toggle("error", error); }
function download(blob, name) { const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1500); }
$("packet-file").addEventListener("change", async (event) => { const file = event.target.files?.[0]; if (!file) return; try { $("packet").value = await file.text(); status("Loaded " + file.name + " · " + file.size.toLocaleString() + " bytes. Ready to authenticate."); } catch (error) { status(error?.message || String(error), true); } });
$("decrypt").addEventListener("click", async () => {
 const packet = $("packet").value.trim(); if (!packet) return status("Paste a D3XX packet or open a .D3XX file first.", true);
 $("decrypt").disabled = true; $("result-panel").classList.add("hidden"); status("Authenticating legacy packet…");
 try { const result = await d3xxDecryptBytes(packet, $("passphrase").value); restored = result.bytes; restoredName = result.metadata?.filename || "decrypted.bin"; restoredMime = result.metadata?.mime || "application/octet-stream"; const isText = result.metadata?.kind === "text" || /^text\\//i.test(restoredMime) || result.metadata?.encoding === "utf-8"; $("result-text").value = isText ? decoder.decode(restored) : ""; $("result-text").placeholder = isText ? "Restored UTF-8 text…" : "Binary output. Use SAVE RESTORED FILE to export it."; $("result-meta").textContent = ["NAME       " + restoredName, "SIZE       " + restored.byteLength.toLocaleString() + " bytes", "MIME       " + restoredMime, "GZIP       " + (result.compressed ? "yes" : "no"), "AUTH       AES-256-GCM · VERIFIED"].join("\\n"); $("result-panel").classList.remove("hidden"); status("Legacy D3XX packet authenticated and restored successfully."); }
 catch (error) { restored = null; status(error?.message || String(error), true); }
 finally { $("decrypt").disabled = false; }
});
$("save").addEventListener("click", () => { if (restored) download(new Blob([restored], { type: restoredMime }), restoredName); });
if ("serviceWorker" in navigator && import.meta.env.PROD) window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => status("Offline cache registration failed.", true)));
