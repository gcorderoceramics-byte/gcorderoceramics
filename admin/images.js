// Turns a photograph from the phone or computer into the .webp sizes the site uses.
async function open(file) {
  const img = new Image(), url = URL.createObjectURL(file);
  img.src = url;
  try { await img.decode(); } catch (e) { throw new Error("This picture could not be opened. Try a JPEG or PNG."); }
  finally { setTimeout(() => URL.revokeObjectURL(url), 60000); }
  return img;
}
function paint(img, [sx, sy, sw, sh], maxW, maxH) {
  const k = Math.min(1, maxW / sw, maxH / sh), c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(sw * k)); c.height = Math.max(1, Math.round(sh * k));
  const g = c.getContext("2d"); g.imageSmoothingQuality = "high";
  g.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
  return c;
}
let encoder;
async function webp(canvas, quality = 84) {
  const blob = await new Promise((ok) => canvas.toBlob(ok, "image/webp", quality / 100));
  if (blob && blob.type === "image/webp") return blob.arrayBuffer();
  // Safari cannot write WebP by itself.
  encoder ||= import("./vendor/webp_enc.js").then((m) => m.default());
  const d = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height);
  const out = (await encoder).encode(d.data, d.width, d.height, {quality, target_size: 0, target_PSNR: 0, method: 4, sns_strength: 50, filter_strength: 60, filter_sharpness: 0, filter_type: 1, partitions: 0, segments: 4, pass: 1, show_compressed: 0, preprocessing: 0, autofilter: 0, partition_limit: 0, alpha_compression: 1, alpha_filtering: 1, alpha_quality: 100, lossless: 0, exact: 0, image_hint: 0, emulate_jpeg_size: 0, thread_level: 0, low_memory: 0, near_lossless: 100, use_delta_palette: 0, use_sharp_yuv: 0, qmin: 0, qmax: 100});
  if (!out) throw new Error("This picture could not be prepared.");
  return out.slice().buffer;
}
// sizes: [[maxWidth, maxHeight], ...] -> [{bytes, w, h}, ...]
export async function photo(file, sizes) {
  const img = await open(file), all = [0, 0, img.naturalWidth, img.naturalHeight], out = [];
  for (const [w, h] of sizes) { const c = paint(img, all, w, h); out.push({bytes: await webp(c), w: c.width, h: c.height}); }
  const c = paint(img, all, 24, 24), d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data, sum = [0, 0, 0];
  for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) sum[k] += d[i + k];
  out.colour = "#" + sum.map((s) => Math.round(s / (d.length / 4)).toString(16).padStart(2, "0")).join("");
  return out;
}
// A picture with a transparent background, trimmed to the pot itself.
export async function cutout(file, sizes) {
  const img = await open(file), c = paint(img, [0, 0, img.naturalWidth, img.naturalHeight], 1000, 1000);
  const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
  let l = c.width, t = c.height, r = -1, b = -1, clear = 0;
  for (let y = 0, i = 3; y < c.height; y++) for (let x = 0; x < c.width; x++, i += 4) {
    if (d[i] < 20) { clear++; continue; }
    if (x < l) l = x; if (x > r) r = x; if (y < t) t = y; if (y > b) b = y;
  }
  if (clear < c.width * c.height * .02 || r < 0) throw new Error("This picture still has its background. A cut-out needs a transparent background, usually a PNG.");
  const k = img.naturalWidth / c.width, out = [];
  for (const [w, h] of sizes) out.push({bytes: await webp(paint(img, [l * k, t * k, (r - l + 1) * k, (b - t + 1) * k], w, h), 88)});
  return out;
}
