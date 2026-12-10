const maxSide = 1600;

function fourCC(view, offset, value) {
  return [...value].every(
    (character, index) =>
      view.getUint8(offset + index) === character.charCodeAt(0),
  );
}

function uint24(view, offset) {
  return view.getUint16(offset, true) + view.getUint8(offset + 2) * 65536;
}

function bitstreamSize(view, start, length, lossless) {
  if (lossless) {
    if (length <= 5 || view.getUint8(start) !== 0x2f) return null;
    const header = view.getUint32(start + 1, true);
    if (header >>> 29 !== 0) return null;
    return [(header & 0x3fff) + 1, ((header >>> 14) & 0x3fff) + 1];
  }
  if (
    length <= 10 ||
    (view.getUint8(start) & 1) !== 0 ||
    view.getUint8(start + 3) !== 0x9d ||
    view.getUint8(start + 4) !== 0x01 ||
    view.getUint8(start + 5) !== 0x2a
  )
    return null;
  return [
    view.getUint16(start + 6, true) & 0x3fff,
    view.getUint16(start + 8, true) & 0x3fff,
  ];
}

export function isStillWebp(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (
    view.byteLength < 26 ||
    !fourCC(view, 0, "RIFF") ||
    !fourCC(view, 8, "WEBP") ||
    view.getUint32(4, true) + 8 !== view.byteLength
  )
    return false;

  let canvas;
  let alpha;
  let dimensions;
  let offset = 12;
  while (offset + 8 <= view.byteLength) {
    const length = view.getUint32(offset + 4, true);
    const start = offset + 8;
    const next = start + length + (length % 2);
    if (
      next > view.byteLength ||
      (length % 2 === 1 && view.getUint8(next - 1) !== 0) ||
      dimensions
    )
      return false;

    if (fourCC(view, offset, "VP8X")) {
      if (
        offset !== 12 ||
        length !== 10 ||
        (view.getUint32(start, true) & 0xffffffef) !== 0
      )
        return false;
      canvas = [uint24(view, start + 4) + 1, uint24(view, start + 7) + 1];
      alpha = view.getUint8(start) !== 0;
    } else if (fourCC(view, offset, "ALPH")) {
      if (!canvas || !alpha || alpha === "parsed" || length <= 1) return false;
      alpha = "parsed";
    } else {
      const lossless = fourCC(view, offset, "VP8L");
      if (!lossless && !fourCC(view, offset, "VP8 ")) return false;
      if ((!lossless && alpha === true) || (lossless && alpha === "parsed"))
        return false;
      dimensions = bitstreamSize(view, start, length, lossless);
      if (!dimensions || dimensions.some((size) => size < 1 || size > maxSide))
        return false;
      if (canvas && canvas.some((size, index) => size !== dimensions[index]))
        return false;
    }
    offset = next;
  }
  return offset === view.byteLength && Boolean(dimensions);
}
