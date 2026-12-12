import * as PDFJS from "unpdf/pdfjs";
import { DocumentInitParameters, DocumentInitParameters as DocumentInitParameters$1, Metadata, Metadata as Metadata$1, PDFDocumentProxy } from "unpdf/pdfjs";
/**
 * Axis-aligned box in PDF user space, origin bottom-left: in the coordinates of
 * the page's `/MediaBox`, unrotated by its `/Rotate`, and unscaled by its
 * `/UserUnit`.
 */
interface Bounds {
  x: number;
  y: number;
  width: number;
  height: number;
}
/** A string is binary data, not a URL. */
type DocumentSource = NonNullable<DocumentInitParameters$1["data"]> | Blob | URL | DocumentInitParameters$1;
interface PageSelection {
  /**
   * Numbers of the pages to process, counting from 1, in the order given.
   * Numbers past the last page are skipped.
   *
   * @default Every page
   */
  pages?: number[];
}
/**
 * Creates a `PDFDocumentProxy` from a document source, with `useSystemFonts:
 * true`. In Node.js with `pdfjs-dist` installed, it uses that package's
 * standard fonts instead of system fonts and its packed CMaps. A PDF.js build
 * other than the serverless one also gets that package's image decoders.
 */
export declare function getDocumentProxy(source: DocumentSource, options?: DocumentInitParameters$1): Promise<PDFDocumentProxy>;
/**
 * Sets the PDF.js build every other method uses. The build loads on first use,
 * so call this before any other method. Without it, the serverless build is
 * used.
 *
 * @example
 * // In Node.js, the legacy build of `pdfjs-dist` (install it first)
 * import { definePDFJSModule } from 'unpdf'
 *
 * definePDFJSModule(() => import('pdfjs-dist/legacy/build/pdf.mjs'))
 */
export declare function definePDFJSModule(pdfjs: () => Promise<any>): void;
export declare function getResolvedPDFJS(): Promise<typeof PDFJS>;
interface Attachment {
  filename: string;
  /** Empty for an attachment without a description. */
  description: string;
  data: Uint8Array;
}
/**
 * Extracts the files embedded in a document, such as the XML invoice of a
 * ZUGFeRD or Factur-X PDF. Files attached to an annotation on a page are left
 * out.
 */
export declare function extractAttachments(source: DocumentSource | PDFDocumentProxy): Promise<Attachment[]>;
interface FormField {
  /** Fully qualified name: the names of the parent fields and the field's own, joined by `.`. */
  name: string;
  type: "text" | "checkbox" | "radiobutton" | "combobox" | "listbox" | "button" | "signature";
  /**
   * Text of a text field, export value of a checked checkbox or the selected
   * radio button (`'Off'` without), or first selected option of a combo or
   * list box. `null` for a box without a selection, a push button, and a
   * signature.
   */
  value: string | null;
  /** Number of the page showing the field's first widget. */
  pageNumber: number | null;
}
/**
 * Extracts the fields of a document's interactive form, an AcroForm, with the
 * values filled in – which the text of a page lacks.
 */
export declare function extractFormFields(source: DocumentSource | PDFDocumentProxy): Promise<FormField[]>;
interface ExtractImagesOptions {
  /**
   * Encoding of each image's `data`: raw RGBA pixels, or a PNG file.
   *
   * @default 'rgba'
   */
  format?: "rgba" | "png";
}
interface ExtractedImage {
  /**
   * RGBA pixels, four bytes per pixel, row by row from the top – or PNG bytes
   * with `format: 'png'`. Paints of the same image share one buffer.
   */
  data: Uint8Array;
  width: number;
  height: number;
  /** PDF.js object ID of the image, `null` for a small inline image, which PDF.js passes without one. */
  key: string | null;
  /** Box the image covers on the page, in PDF user space with the origin at the bottom left. */
  bounds: Bounds;
}
/**
 * Extracts the images painted on a page – image XObjects, inline images, and
 * image masks – as RGBA pixels. Image masks come out opaque black where they
 * paint and transparent elsewhere, since their color is the fill color at the
 * time of painting. A 1×1 image mask that paints its pixel, which PDF.js
 * turns into a solid fill, is skipped.
 *
 * @remarks
 * A caller-supplied document proxy created with `isOffscreenCanvasSupported`
 * or `isImageDecoderSupported` (both on by default outside of Node.js) hands
 * some images out as bitmaps instead of pixels, which are skipped.
 */
export declare function extractImages(source: DocumentSource | PDFDocumentProxy, pageNumber: number, options?: ExtractImagesOptions): Promise<ExtractedImage[]>;
interface RenderPageAsImageOptions {
  canvasImport?: () => Promise<typeof import("@napi-rs/canvas")>;
  /** @default 1 */
  scale?: number;
  width?: number;
  height?: number;
  /**
   * Most pixels the canvases of a render may hold at once – the page's own and
   * the intermediate ones PDF.js draws soft masks and transparency groups into
   * – pooled with the other renders running on the document. A page's declared
   * size and nesting set them, so a tiny PDF can otherwise allocate gigabytes.
   * Renders beyond it throw; pass `Infinity` to lift it.
   *
   * @default 33_554_432
   */
  maxCanvasPixels?: number;
  /** @default 'png' */
  format?: "png" | "jpeg" | "webp";
  /** Encoder quality from 0 to 1, for `jpeg` and `webp` only. */
  quality?: number;
  toDataURL?: boolean;
}
export declare function renderPageAsImage(source: DocumentSource | PDFDocumentProxy, pageNumber: number, options?: RenderPageAsImageOptions & {
  toDataURL?: false;
}): Promise<Uint8Array>;
export declare function renderPageAsImage(source: DocumentSource | PDFDocumentProxy, pageNumber: number, options: RenderPageAsImageOptions & {
  toDataURL: true;
}): Promise<string>;
export declare function renderPageAsImage(source: DocumentSource | PDFDocumentProxy, pageNumber: number, options?: RenderPageAsImageOptions): Promise<Uint8Array | string>;
/**
 * Registers PDF.js' JBIG2 and OpenJPEG decoders, which CCITT, JBIG2, and JPEG
 * 2000 images need, with the serverless PDF.js build. `extractImages`,
 * `renderPageAsImage`, and `inspectPages` call this themselves, so a bundle that
 * only extracts text leaves the decoders out. Call it before decoding these
 * images through PDF.js directly; the decoders load on the first such image.
 * Another build set through `definePDFJSModule`, such as `pdfjs-dist`, ignores
 * it and loads its decoders from `wasmUrl`, which `getDocumentProxy` sets in
 * Node.js.
 */
export declare function registerImageDecoders(): void;
interface PageInspection {
  /** Characters of all text on the page, visible or not, whitespace excluded. */
  textLength: number;
  /**
   * Characters that paint nothing: drawn with text rendering mode 3 or 7 –
   * typically the OCR layer of a scan – or in a layer the document hides.
   * Whitespace excluded.
   */
  invisibleTextLength: number;
  /** Image XObjects, inline images, and image masks painted on the page. */
  imageCount: number;
  /**
   * Fraction of the page's view box covered by images, from 0 to 1. Overlapping
   * images count once, and a rotated or skewed image counts with its
   * axis-aligned bounds.
   */
  imageCoverage: number;
}
/**
 * Measures the text and images of every page, such as to tell scanned pages
 * from born-digital ones. Where that line lies is left to the caller.
 */
export declare function inspectPages(source: DocumentSource | PDFDocumentProxy, options?: PageSelection): Promise<{
  totalPages: number;
  pages: PageInspection[];
}>;
interface LinkItem {
  /** Target of an external link, `null` for a link within the document. */
  url: string | null;
  /** Number of the page a link within the document leads to, `null` for an external link. */
  targetPageNumber: number | null;
  bounds: Bounds;
}
export declare function extractLinks(source: DocumentSource | PDFDocumentProxy, options?: PageSelection): Promise<{
  totalPages: number;
  links: string[][];
}>;
/**
 * Extracts the link annotations of each page, leaving out links that lead
 * neither to a URL nor to a page of the document.
 */
export declare function extractLinkItems(source: DocumentSource | PDFDocumentProxy, options?: PageSelection): Promise<{
  totalPages: number;
  links: LinkItem[][];
}>;
interface PDFInfo<DateValue = string> {
  PDFFormatVersion: string;
  Language: string | null;
  EncryptFilterName: string | null;
  IsLinearized: boolean;
  IsAcroFormPresent: boolean;
  IsXFAPresent: boolean;
  IsCollectionPresent: boolean;
  IsSignaturesPresent: boolean;
  Title?: string;
  Author?: string;
  Subject?: string;
  Keywords?: string;
  Creator?: string;
  Producer?: string;
  CreationDate?: DateValue;
  ModDate?: DateValue;
  Trapped?: {
    name: string;
  };
  /** Non-standard `/Info` entries, keyed by their PDF name. */
  Custom?: Map<string, string | number | boolean | {
    name: string;
  }>;
}
export declare function getMeta<ParseDates extends boolean = false>(source: DocumentSource | PDFDocumentProxy, options?: {
  parseDates?: ParseDates;
}): Promise<{
  info: PDFInfo<ParseDates extends true ? Date | null : string>;
  metadata: Metadata$1 | null;
}>;
interface OutlineItem {
  title: string;
  /** URL the entry leads to, `null` for an entry leading into the document or nowhere. */
  url: string | null;
  /** Number of the page the entry leads to, `null` for an entry leading to a URL or nowhere. */
  targetPageNumber: number | null;
  items: OutlineItem[];
}
/** Extracts the outline of a document, its bookmarks. */
export declare function extractOutline(source: DocumentSource | PDFDocumentProxy): Promise<OutlineItem[]>;
interface StructuredTextItem {
  str: string;
  /** X position in PDF coordinate space (origin: bottom-left). */
  x: number;
  /** Y position in PDF coordinate space (origin: bottom-left). */
  y: number;
  /** Width in device space. */
  width: number;
  /** Height in device space. */
  height: number;
  /** Font size derived from the transformation matrix. */
  fontSize: number;
  /** Font family, empty when unknown. */
  fontFamily: string;
  dir: "ltr" | "rtl" | "ttb";
  hasEOL: boolean;
}
export declare function extractTextItems(source: DocumentSource | PDFDocumentProxy, options?: PageSelection): Promise<{
  totalPages: number;
  items: StructuredTextItem[][];
}>;
export declare function extractText(source: DocumentSource | PDFDocumentProxy, options?: PageSelection & {
  mergePages?: false;
}): Promise<{
  totalPages: number;
  text: string[];
}>;
export declare function extractText(source: DocumentSource | PDFDocumentProxy, options: PageSelection & {
  mergePages: true;
}): Promise<{
  totalPages: number;
  text: string;
}>;
export declare function extractText(source: DocumentSource | PDFDocumentProxy, options?: PageSelection & {
  mergePages?: boolean;
}): Promise<{
  totalPages: number;
  text: string | string[];
}>;
export type { Attachment, Bounds, DocumentInitParameters, DocumentSource, ExtractImagesOptions, ExtractedImage, FormField, LinkItem, Metadata, OutlineItem, PDFInfo, PageInspection, RenderPageAsImageOptions, StructuredTextItem };