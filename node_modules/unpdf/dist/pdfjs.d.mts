type PageViewportParameters = {
  /**
   * - The xMin, yMin, xMax and
   * yMax coordinates.
   */
  viewBox: Array<number>;
  /**
   * - The size of units.
   */
  userUnit: number;
  /**
   * - The scale of the viewport.
   */
  scale: number;
  /**
   * - The rotation, in degrees, of the viewport.
   */
  rotation: number;
  /**
   * - The horizontal, i.e. x-axis, offset. The
   * default value is `0`.
   */
  offsetX?: number | undefined;
  /**
   * - The vertical, i.e. y-axis, offset. The
   * default value is `0`.
   */
  offsetY?: number | undefined;
  /**
   * - If true, the y-axis will not be flipped.
   * The default value is `false`.
   */
  dontFlip?: boolean | undefined;
};
type PageViewportCloneParameters = {
  /**
   * - The scale, overriding the one in the cloned
   * viewport. The default value is `this.scale`.
   */
  scale?: number | undefined;
  /**
   * - The rotation, in degrees, overriding the one
   * in the cloned viewport. The default value is `this.rotation`.
   */
  rotation?: number | undefined;
  /**
   * - The horizontal, i.e. x-axis, offset.
   * The default value is `this.offsetX`.
   */
  offsetX?: number | undefined;
  /**
   * - The vertical, i.e. y-axis, offset.
   * The default value is `this.offsetY`.
   */
  offsetY?: number | undefined;
  /**
   * - If true, the x-axis will not be flipped.
   * The default value is `false`.
   */
  dontFlip?: boolean | undefined;
};
/**
 * @typedef {object} PageViewportParameters
 * @property {Array<number>} viewBox - The xMin, yMin, xMax and
 *   yMax coordinates.
 * @property {number} userUnit - The size of units.
 * @property {number} scale - The scale of the viewport.
 * @property {number} rotation - The rotation, in degrees, of the viewport.
 * @property {number} [offsetX] - The horizontal, i.e. x-axis, offset. The
 *   default value is `0`.
 * @property {number} [offsetY] - The vertical, i.e. y-axis, offset. The
 *   default value is `0`.
 * @property {boolean} [dontFlip] - If true, the y-axis will not be flipped.
 *   The default value is `false`.
 */
/**
 * @typedef {object} PageViewportCloneParameters
 * @property {number} [scale] - The scale, overriding the one in the cloned
 *   viewport. The default value is `this.scale`.
 * @property {number} [rotation] - The rotation, in degrees, overriding the one
 *   in the cloned viewport. The default value is `this.rotation`.
 * @property {number} [offsetX] - The horizontal, i.e. x-axis, offset.
 *   The default value is `this.offsetX`.
 * @property {number} [offsetY] - The vertical, i.e. y-axis, offset.
 *   The default value is `this.offsetY`.
 * @property {boolean} [dontFlip] - If true, the x-axis will not be flipped.
 *   The default value is `false`.
 */
/**
 * PDF page viewport created based on scale, rotation and offset.
 */
declare class PageViewport$1 {
  /**
   * @param {PageViewportParameters} params
   */
  constructor({ viewBox, userUnit, scale, rotation, offsetX, offsetY, dontFlip }: PageViewportParameters);
  viewBox: number[];
  userUnit: number;
  scale: number;
  rotation: number;
  offsetX: number;
  offsetY: number;
  transform: number[];
  width: number;
  height: number;
  /**
   * The original, un-scaled, viewport dimensions.
   * @type {object}
   */
  get rawDims(): object;
  /**
   * Clones viewport, with optional additional properties.
   * @param {PageViewportCloneParameters} [params]
   * @returns {PageViewport} Cloned viewport.
   */
  clone({ scale, rotation, offsetX, offsetY, dontFlip }?: PageViewportCloneParameters): PageViewport$1;
  /**
   * Converts PDF point to the viewport coordinates. For examples, useful for
   * converting PDF location into canvas pixel coordinates.
   * @param {number} x - The x-coordinate.
   * @param {number} y - The y-coordinate.
   * @returns {Array} Array containing `x`- and `y`-coordinates of the
   *   point in the viewport coordinate space.
   * @see {@link convertToPdfPoint}
   */
  convertToViewportPoint(x: number, y: number): any[];
  /**
   * Converts viewport coordinates to the PDF location. For examples, useful
   * for converting canvas pixel location into PDF one.
   * @param {number} x - The x-coordinate.
   * @param {number} y - The y-coordinate.
   * @returns {Array} Array containing `x`- and `y`-coordinates of the
   *   point in the PDF coordinate space.
   * @see {@link convertToViewportPoint}
   */
  convertToPdfPoint(x: number, y: number): any[];
}
declare class OptionalContentConfig {
  static fromSerializable({ data, renderingIntent, groupState }: {
    data: any;
    renderingIntent: any;
    groupState: any;
  }): OptionalContentConfig;
  constructor(data: any, renderingIntent?: number, groupState?: null);
  creator: null;
  name: null;
  renderingIntent: number;
  isVisible(group: any): any;
  setVisibility(id: any, visible?: boolean, preserveRB?: boolean): void;
  setOCGState({ state, preserveRB }: {
    state: any;
    preserveRB: any;
  }): void;
  get hasInitialVisibility(): boolean;
  getOrder(): any;
  getGroup(id: any): any;
  getHash(): string;
  get serializable(): {
    data: any;
    renderingIntent: number;
    groupState: Map<any, any>;
  };
  [Symbol.iterator](): MapIterator<[any, any]>;
  #private;
}
/**
 * Key/value storage for annotation data in forms.
 */
declare class AnnotationStorage {
  onSetModified: null;
  onResetModified: null;
  onAnnotationEditor: null;
  /**
   * Get the value for a given key if it exists, or return the default value.
   * @param {string} key
   * @param {object} defaultValue
   * @returns {object}
   */
  getValue(key: string, defaultValue: object): object;
  /**
   * Get the value for a given key.
   * @param {string} key
   * @returns {object}
   */
  getRawValue(key: string): object;
  /**
   * Remove a value from the storage.
   * @param {string} key
   */
  remove(key: string): void;
  /**
   * Set the value for a given key
   * @param {string} key
   * @param {object} value
   */
  setValue(key: string, value: object): void;
  /**
   * Check if the storage contains the given key.
   * @param {string} key
   * @returns {boolean}
   */
  has(key: string): boolean;
  get size(): number;
  resetModified(): void;
  /**
   * @returns {PrintAnnotationStorage}
   */
  get print(): PrintAnnotationStorage;
  /**
   * PLEASE NOTE: Only intended for usage within the API itself.
   * @ignore
   */
  get serializable(): Readonly<{
    map: null;
    hash: "";
    transfer: undefined;
  }> | {
    map: Map<any, any>;
    hash: string;
    transfer: any[];
  };
  get editorStats(): any;
  resetModifiedIds(): void;
  updateEditor(annotationId: any, data: any): boolean;
  getEditor(annotationId: any): any;
  /**
   * @returns {{ids: Set<string>, hash: string}}
   */
  get modifiedIds(): {
    ids: Set<string>;
    hash: string;
  };
  [Symbol.iterator](): MapIterator<[any, any]>;
  #private;
}
/**
 * A special `AnnotationStorage` for use during printing, where the serializable
 * data is *frozen* upon initialization, to prevent scripting from modifying its
 * contents. (Necessary since printing is triggered synchronously in browsers.)
 */
declare class PrintAnnotationStorage extends AnnotationStorage {
  constructor(parent: any);
  /**
   * PLEASE NOTE: Only intended for usage within the API itself.
   * @ignore
   */
  get serializable(): Readonly<{
    map: null;
    hash: "";
    transfer: undefined;
  }>;
  get modifiedIds(): any;
  #private;
}
/**
 * Maps between page IDs and page numbers, allowing bidirectional conversion
 * between the two representations. This is useful when the page numbering
 * in the PDF document doesn't match the default sequential ordering.
 *
 * When #pageNumberToId is null the mapping is the identity (page N has ID N).
 */
declare class PagesMapper {
  set pagesNumber(n: number);
  get pagesNumber(): number;
  /**
   * Move a set of pages to a new position.
   * @param {Set<number>} selectedPages - Page numbers being moved (1-indexed).
   * @param {number[]} pagesToMove - Ordered list of page numbers to move.
   * @param {number} index - Zero-based insertion index in the page-number list.
   */
  movePages(selectedPages: Set<number>, pagesToMove: number[], index: number): void;
  /**
   * Deletes a set of pages.
   * @param {Array<number>} pagesToDelete - Page numbers to delete (1-indexed),
   *   unique and sorted ascending.
   */
  deletePages(pagesToDelete: Array<number>): void;
  cancelDelete(): void;
  cleanSavedData(): void;
  /**
   * Records which pages are being copied so that pastePages can insert them.
   * @param {Uint32Array} pagesToCopy - Page numbers to copy (1-indexed).
   */
  copyPages(pagesToCopy: Uint32Array): void;
  cancelCopy(): void;
  /**
   * Inserts the previously copied pages at the given position.
   * @param {number} index - Zero-based insertion index in the page-number list.
   */
  pastePages(index: number): void;
  /**
   * Checks if the page mappings have been altered from their initial state.
   * @returns {boolean}
   */
  hasBeenAltered(): boolean;
  /**
   * Gets the current page mapping suitable for saving.
   * @param {Map<number, Array<number>>} [idToPageNumber]
   * @param {Int32Array} [copyLevels]
   * @returns {{pageInfos: Array<object>, copyLevels: Int32Array | null}}
   */
  getPageMappingForSaving(idToPageNumber?: Map<number, Array<number>>, copyLevels?: Int32Array): {
    pageInfos: Array<object>;
    copyLevels: Int32Array | null;
  };
  extractPages(extractedPageNumbers: any): {
    pageInfos: Array<object>;
    copyLevels: Int32Array | null;
  };
  /**
   * Gets the previous page number for a given page number.
   * Negative values indicate a copied page (the absolute value is the source).
   * @param {number} pageNumber
   * @returns {number}
   */
  getPrevPageNumber(pageNumber: number): number;
  /**
   * Gets the first page number that currently maps to the given page ID.
   * @param {number} id - The page ID (1-indexed).
   * @returns {number} The page number, or 0 if not found.
   */
  getPageNumber(id: number): number;
  /**
   * Gets the page ID for a given page number.
   * @param {number} pageNumber - The page number (1-indexed).
   * @returns {number} The page ID, or the page number itself if no mapping
   *   exists.
   */
  getPageId(pageNumber: number): number;
  getMapping(): Uint32Array<ArrayBufferLike> | undefined;
  #private;
}
/**
 * Attachment value.
 */
type CatalogAttachmentContent = Uint8Array | null;
/**
 * Attachment metadata.
 */
type CatalogAttachment = {
  /**
   * Value, when already available.
   */
  content?: CatalogAttachmentContent | undefined;
  /**
   *   Description.
   */
  description: string;
  /**
   *   Filename (just the basename) for display.
   */
  filename: string;
  /**
   *   File path.
   */
  rawFilename: string;
};
declare class Metadata {
  constructor({ parsedData, rawData }: {
    parsedData: any;
    rawData: any;
  });
  getRaw(): any;
  get(name: any): any;
  [Symbol.iterator](): any;
  #private;
}
export declare const isValidExplicitDest: (dest?: any) => boolean;
declare class StatTimer {
  times: any[];
  time(name: any): void;
  timeEnd(name: any): void;
  toString(): string;
  #private;
}
/**
 * A PDF document and page is built of many objects. E.g. there are objects for
 * fonts, images, rendering code, etc. These objects may get processed inside of
 * a worker. This class implements some basic methods to manage these objects.
 */
declare class PDFObjects {
  /**
   * If called *without* callback, this returns the data of `objId` but the
   * object needs to be resolved. If it isn't, this method throws.
   *
   * If called *with* a callback, the callback is called with the data of the
   * object once the object is resolved. That means, if you call this method
   * and the object is already resolved, the callback gets called right away.
   * @param {string} objId
   * @param {Function} [callback]
   * @param {Function} [errorCallback] - Called with the rejection reason if the
   *   object fails to resolve (e.g. it could never be delivered). Only used
   *   together with `callback`.
   * @returns {any}
   */
  get(objId: string, callback?: Function, errorCallback?: Function): any;
  /**
   * @param {string} objId
   * @returns {boolean}
   */
  has(objId: string): boolean;
  /**
   * @param {string} objId
   * @returns {boolean}
   */
  delete(objId: string): boolean;
  /**
   * Resolves the object `objId` with optional `data`.
   * @param {string} objId
   * @param {any} [data]
   */
  resolve(objId: string, data?: any): void;
  /**
   * Rejects the object `objId`, signalling that it will never be resolved.
   * @param {string} objId
   * @param {Error} reason
   */
  reject(objId: string, reason: Error): void;
  clear(): void;
  [Symbol.iterator](): Generator<any[], void, unknown>;
  #private;
}
declare const AbortException_base: any;
/**
 * Error used to indicate task cancellation.
 */
export declare class AbortException extends AbortException_base {
  [x: string]: any;
  constructor(msg: any);
}
export declare namespace AnnotationEditorParamsType {
  let RESIZE: number;
  let CREATE: number;
  let FREETEXT_SIZE: number;
  let FREETEXT_COLOR: number;
  let FREETEXT_OPACITY: number;
  let INK_COLOR: number;
  let INK_THICKNESS: number;
  let INK_OPACITY: number;
  let INK_COLOR_AND_OPACITY: number;
  let HIGHLIGHT_COLOR: number;
  let HIGHLIGHT_THICKNESS: number;
  let HIGHLIGHT_FREE: number;
  let HIGHLIGHT_SHOW_ALL: number;
  let DRAW_STEP: number;
}
export declare namespace AnnotationEditorType {
  let DISABLE: number;
  let NONE: number;
  let FREETEXT: number;
  let HIGHLIGHT: number;
  let STAMP: number;
  let INK: number;
  let POPUP: number;
  let SIGNATURE: number;
  let COMMENT: number;
}
export declare namespace AnnotationMode {
  let DISABLE_1: number;
  export { DISABLE_1 as DISABLE };
  export let ENABLE: number;
  export let ENABLE_FORMS: number;
  export let ENABLE_STORAGE: number;
}
export declare namespace AnnotationType {
  export let TEXT: number;
  export let LINK: number;
  let FREETEXT_1: number;
  export { FREETEXT_1 as FREETEXT };
  export let LINE: number;
  export let SQUARE: number;
  export let CIRCLE: number;
  export let POLYGON: number;
  export let POLYLINE: number;
  let HIGHLIGHT_1: number;
  export { HIGHLIGHT_1 as HIGHLIGHT };
  let UNDERLINE_1: number;
  export { UNDERLINE_1 as UNDERLINE };
  export let SQUIGGLY: number;
  export let STRIKEOUT: number;
  let STAMP_1: number;
  export { STAMP_1 as STAMP };
  export let CARET: number;
  let INK_1: number;
  export { INK_1 as INK };
  let POPUP_1: number;
  export { POPUP_1 as POPUP };
  export let FILEATTACHMENT: number;
  export let SOUND: number;
  export let MOVIE: number;
  export let WIDGET: number;
  export let SCREEN: number;
  export let PRINTERMARK: number;
  export let TRAPNET: number;
  export let WATERMARK: number;
  export let THREED: number;
  export let REDACT: number;
  export let RICHMEDIA: number;
}
/**
 * Attempts to create a valid absolute URL.
 * @param {URL|string} url - An absolute, or relative, URL.
 * @param {URL|string} [baseUrl] - An absolute URL.
 * @param {object} [options]
 * @returns {URL | null} Either a valid {@link URL}, or `null` otherwise.
 */
export declare function createValidAbsoluteUrl(url: URL | string, baseUrl?: URL | string, options?: object): URL | null;
export declare class FeatureTest {
  static get isLittleEndian(): any;
  static get isOffscreenCanvasSupported(): any;
  static get isImageDecoderSupported(): any;
  static get isVideoFrameSupported(): any;
  static get isFloat16ArraySupported(): any;
  static get isSanitizerSupported(): any;
  static get platform(): any;
  static get isCanvasFilterSupported(): any;
  static get isAlphaColorInputSupported(): any;
  static get isBackdropFilterSupported(): any;
}
export declare function getUuid(): string;
export declare namespace ImageKind {
  let GRAYSCALE_1BPP: number;
  let RGB_24BPP: number;
  let RGBA_32BPP: number;
}
declare const InvalidPDFException_base: any;
export declare class InvalidPDFException extends InvalidPDFException_base {
  [x: string]: any;
  constructor(msg: any);
}
export declare function makeArr(): never[];
export declare function makeMap(): Map<any, any>;
export declare function makeObj(): any;
export declare function makeSet(): Set<any>;
export declare function normalizeUnicode(str: any): any;
export declare namespace OPS {
  export let dependency: number;
  export let setLineWidth: number;
  export let setLineCap: number;
  export let setLineJoin: number;
  export let setMiterLimit: number;
  export let setDash: number;
  export let setRenderingIntent: number;
  export let setFlatness: number;
  export let setGState: number;
  export let save: number;
  export let restore: number;
  export let transform: number;
  let moveTo_1: number;
  export { moveTo_1 as moveTo };
  let lineTo_1: number;
  export { lineTo_1 as lineTo };
  let curveTo_1: number;
  export { curveTo_1 as curveTo };
  export let curveTo2: number;
  export let curveTo3: number;
  let closePath_1: number;
  export { closePath_1 as closePath };
  export let rectangle: number;
  export let stroke: number;
  export let closeStroke: number;
  export let fill: number;
  export let eoFill: number;
  export let fillStroke: number;
  export let eoFillStroke: number;
  export let closeFillStroke: number;
  export let closeEOFillStroke: number;
  export let endPath: number;
  export let clip: number;
  export let eoClip: number;
  export let beginText: number;
  export let endText: number;
  export let setCharSpacing: number;
  export let setWordSpacing: number;
  export let setHScale: number;
  export let setLeading: number;
  export let setFont: number;
  export let setTextRenderingMode: number;
  export let setTextRise: number;
  export let moveText: number;
  export let setLeadingMoveText: number;
  export let setTextMatrix: number;
  export let nextLine: number;
  export let showText: number;
  export let showSpacedText: number;
  export let nextLineShowText: number;
  export let nextLineSetSpacingShowText: number;
  export let setCharWidth: number;
  export let setCharWidthAndBounds: number;
  export let setStrokeColorSpace: number;
  export let setFillColorSpace: number;
  export let setStrokeColor: number;
  export let setStrokeColorN: number;
  export let setFillColor: number;
  export let setFillColorN: number;
  export let setStrokeGray: number;
  export let setFillGray: number;
  export let setStrokeRGBColor: number;
  export let setFillRGBColor: number;
  export let setStrokeCMYKColor: number;
  export let setFillCMYKColor: number;
  export let shadingFill: number;
  export let beginInlineImage: number;
  export let beginImageData: number;
  export let endInlineImage: number;
  export let paintXObject: number;
  export let markPoint: number;
  export let markPointProps: number;
  export let beginMarkedContent: number;
  export let beginMarkedContentProps: number;
  export let endMarkedContent: number;
  export let beginCompat: number;
  export let endCompat: number;
  export let paintFormXObjectBegin: number;
  export let paintFormXObjectEnd: number;
  export let beginGroup: number;
  export let endGroup: number;
  export let beginAnnotation: number;
  export let endAnnotation: number;
  export let paintImageMaskXObject: number;
  export let paintImageMaskXObjectGroup: number;
  export let paintImageXObject: number;
  export let paintInlineImageXObject: number;
  export let paintInlineImageXObjectGroup: number;
  export let paintImageXObjectRepeat: number;
  export let paintImageMaskXObjectRepeat: number;
  export let paintSolidColorImageMask: number;
  export let constructPath: number;
  export let setStrokeTransparent: number;
  export let setFillTransparent: number;
  export let rawFillPath: number;
}
declare const PasswordException_base: any;
export declare class PasswordException extends PasswordException_base {
  [x: string]: any;
  constructor(msg: any, code: any);
  code: any;
}
export declare namespace PasswordResponses {
  let NEED_PASSWORD: number;
  let INCORRECT_PASSWORD: number;
}
export declare namespace PermissionFlag {
  let PRINT_1: number;
  export { PRINT_1 as PRINT };
  export let MODIFY_CONTENTS: number;
  export let COPY: number;
  export let MODIFY_ANNOTATIONS: number;
  export let FILL_INTERACTIVE_FORMS: number;
  export let COPY_FOR_ACCESSIBILITY: number;
  export let ASSEMBLE: number;
  export let PRINT_HIGH_QUALITY: number;
}
declare const ResponseException_base: any;
export declare class ResponseException extends ResponseException_base {
  [x: string]: any;
  constructor(msg: any, status: any, missing: any);
  status: any;
  missing: any;
}
export declare function shadow(obj: any, prop: any, value: any, nonSerializable?: boolean): any;
/**
 * Remove, or replace, the hash property of the URL.
 * @param {URL|string} url - The absolute, or relative, URL.
 * @param {string} hash - The hash property (use an empty string to remove it).
 * @param {boolean} [allowRel] - Allow relative URLs.
 * @returns {string} The resulting URL string.
 */
export declare function updateUrlHash(url: URL | string, hash: string, allowRel?: boolean): string;
export declare class Util {
  static get hexNums(): any;
  static makeHexColor(r: any, g: any, b: any): string;
  static get identity0to256Map(): any;
  static transform(m1: any, m2: any): any[];
  static multiplyByDOMMatrix(m: any, md: any): any[];
  static applyTransform(p: any, m: any, pos?: number): void;
  static applyTransformToBezier(p: any, transform: any, pos?: number): void;
  static applyInverseTransform(p: any, m: any): void;
  static axialAlignedBoundingBox(rect: any, transform: any, output: any): void;
  static inverseTransform(m: any): number[];
  static singularValueDecompose2dScale(matrix: any, output: any): void;
  static normalizeRect(rect: any): any;
  static intersect(rect1: any, rect2: any): number[] | null;
  static pointBoundingBox(x: any, y: any, minMax: any): void;
  static rectBoundingBox(x0: any, y0: any, x1: any, y1: any, minMax: any): void;
  static #getExtremumOnCurve(x0: any, x1: any, x2: any, x3: any, y0: any, y1: any, y2: any, y3: any, t: any, minMax: any): void;
  static #getExtremum(x0: any, x1: any, x2: any, x3: any, y0: any, y1: any, y2: any, y3: any, a: any, b: any, c: any, minMax: any): void;
  static bezierBoundingBox(x0: any, y0: any, x1: any, y1: any, x2: any, y2: any, x3: any, y3: any, minMax: any): void;
}
export declare namespace VerbosityLevel {
  let ERRORS: number;
  let WARNINGS: number;
  let INFOS: number;
}
declare class MessageHandler {
  constructor(sourceName: any, targetName: any, comObj: any);
  on(actionName: any, handler: any): void;
  /**
   * Sends a message to the comObj to invoke the action with the supplied data.
   * @param {string} actionName - Action to call.
   * @param {JSON} data - JSON data to send.
   * @param {Array} [transfers] - List of transfers/ArrayBuffers.
   */
  send(actionName: string, data: JSON, transfers?: any[]): void;
  /**
   * Sends a message to the comObj to invoke the action with the supplied data.
   * Expects that the other side will callback with the response.
   * @param {string} actionName - Action to call.
   * @param {JSON} data - JSON data to send.
   * @param {Array} [transfers] - List of transfers/ArrayBuffers.
   * @returns {Promise} Promise to be resolved with response data.
   */
  sendWithPromise(actionName: string, data: JSON, transfers?: any[]): Promise<any>;
  /**
   * Sends a message to the comObj to invoke the action with the supplied data.
   * Expect that the other side will callback to signal 'start_complete'.
   * @param {string} actionName - Action to call.
   * @param {JSON} data - JSON data to send.
   * @param {object} queueingStrategy - Strategy to signal backpressure based on
   *                 internal queue.
   * @param {Array} [transfers] - List of transfers/ArrayBuffers.
   * @returns {ReadableStream} ReadableStream to read data in chunks.
   */
  sendWithStream(actionName: string, data: JSON, queueingStrategy: object, transfers?: any[]): ReadableStream;
  destroy(): void;
  get destroyed(): boolean;
  #private;
}
type TypedArray = Int8Array | Uint8Array | Uint8ClampedArray | Int16Array | Uint16Array | Int32Array | Uint32Array | Float32Array | Float64Array;
type RefProxy = {
  num: number;
  gen: number;
};
/**
 * Document initialization / loading parameters object.
 */
type DocumentInitParameters = {
  /**
   * - The URL of the PDF.
   */
  url?: string | URL | undefined;
  /**
   * -
   * Binary PDF data.
   * Use TypedArrays (Uint8Array) to improve the memory usage. If PDF data is
   * BASE64-encoded, use `atob()` to convert it to a binary string first.
   *
   * NOTE: If TypedArrays are used they will generally be transferred to the
   * worker-thread. This will help reduce main-thread memory usage, however
   * it will take ownership of the TypedArrays.
   */
  data?: string | number[] | ArrayBuffer | TypedArray | undefined;
  /**
   * - Basic authentication headers.
   */
  httpHeaders?: object | undefined;
  /**
   * - Indicates whether or not
   * cross-site Access-Control requests should be made using credentials such
   * as cookies or authorization headers. The default is `false`.
   */
  withCredentials?: boolean | undefined;
  /**
   * - For decrypting password-protected PDFs.
   */
  password?: string | undefined;
  /**
   * - Allows for using a custom range
   * transport implementation.
   */
  range?: PDFDataRangeTransport | undefined;
  /**
   * - Specify maximum number of bytes fetched
   * per range request. The default value is 65536 (= 2^16).
   */
  rangeChunkSize?: number | undefined;
  /**
   * - The worker that will be used for loading and
   * parsing the PDF data.
   */
  worker?: PDFWorker | undefined;
  /**
   * - Controls the logging level; the constants
   * from {@link VerbosityLevel} should be used.
   */
  verbosity?: number | undefined;
  /**
   * - The base URL of the document, used when
   * attempting to recover valid absolute URLs for annotations, and outline
   * items, that (incorrectly) only specify relative URLs.
   */
  docBaseUrl?: string | undefined;
  /**
   * - The URL where the predefined Adobe CMaps are
   * located. Include the trailing slash.
   */
  cMapUrl?: string | undefined;
  /**
   * - Specifies if the Adobe CMaps are binary
   * packed or not. The default value is `true`.
   */
  cMapPacked?: boolean | undefined;
  /**
   * - The URL where the predefined ICC profiles are
   * located. Include the trailing slash.
   */
  iccUrl?: string | undefined;
  /**
   * - When `true`, fonts that aren't
   * embedded in the PDF document will fallback to a system font.
   * The default value is `true` in web environments and `false` in Node.js;
   * unless `disableFontFace === true` in which case this defaults to `false`
   * regardless of the environment (to prevent completely broken fonts).
   */
  useSystemFonts?: boolean | undefined;
  /**
   * - The URL where the standard font
   * files are located. Include the trailing slash.
   */
  standardFontDataUrl?: string | undefined;
  /**
   * - The URL where the wasm files are located.
   * Include the trailing slash.
   */
  wasmUrl?: string | undefined;
  /**
   * - Enable using the Fetch API in the
   * worker-thread when reading built-in CMap files, standard font files,
   * and wasm files. If `true`, the `BinaryDataFactory` option is ignored.
   * The default value is `true` in web environments and `false` in Node.js.
   */
  useWorkerFetch?: boolean | undefined;
  /**
   * - Attempt to use WebAssembly in order to
   * improve e.g. image decoding performance.
   * The default value is `true`.
   */
  useWasm?: boolean | undefined;
  /**
   * - Reject certain promises, e.g.
   * `getOperatorList`, `getTextContent`, and `RenderTask`, when the associated
   * PDF data cannot be successfully parsed, instead of attempting to recover
   * whatever possible of the data. The default value is `false`.
   */
  stopAtErrors?: boolean | undefined;
  /**
   * - The maximum allowed image size in total
   * pixels, i.e. width * height. Images above this value will not be rendered.
   * Use -1 for no limit, which is also the default value.
   */
  maxImageSize?: number | undefined;
  /**
   * - Determines if we can use
   * `OffscreenCanvas` in the worker. Primarily used to improve performance of
   * image conversion/rendering.
   * The default value is `true` in web environments and `false` in Node.js.
   */
  isOffscreenCanvasSupported?: boolean | undefined;
  /**
   * - Determines if we can use
   * `ImageDecoder` in the worker. Primarily used to improve performance of
   * image conversion/rendering.
   * The default value is `true` in web environments and `false` in Node.js.
   */
  isImageDecoderSupported?: boolean | undefined;
  /**
   * - The integer value is used to
   * know when an image must be resized (uses `OffscreenCanvas` in the worker).
   * If it's -1 then a possibly slow algorithm is used to guess the max value.
   */
  canvasMaxAreaInBytes?: number | undefined;
  /**
   * - By default fonts are converted to
   * OpenType fonts and loaded via the Font Loading API or `@font-face` rules.
   * If disabled, fonts will be rendered using a built-in font renderer that
   * constructs the glyphs with primitive path commands.
   * The default value is `false` in web environments and `true` in Node.js.
   */
  disableFontFace?: boolean | undefined;
  /**
   * - Include additional properties,
   * which are unused during rendering of PDF documents, when exporting the
   * parsed font data from the worker-thread. This may be useful for debugging
   * purposes (and backwards compatibility), but note that it will lead to
   * increased memory usage. The default value is `false`.
   */
  fontExtraProperties?: boolean | undefined;
  /**
   * - Render Xfa forms if any.
   * The default value is `false`.
   */
  enableXfa?: boolean | undefined;
  /**
   * - Specify an explicit document
   * context to create elements with and to load resources, such as fonts,
   * into. Defaults to the current document.
   * NOTE: Worker rendering is disabled when this is set to a custom document.
   */
  ownerDocument?: HTMLDocument | undefined;
  /**
   * - Disable range request loading of PDF
   * files. When enabled, and if the server supports partial content requests,
   * then the PDF will be fetched in chunks. The default value is `false`.
   */
  disableRange?: boolean | undefined;
  /**
   * - Disable streaming of PDF file data.
   * By default PDF.js attempts to load PDF files in chunks. The default value
   * is `false`.
   */
  disableStream?: boolean | undefined;
  /**
   * - Disable pre-fetching of PDF file
   * data. When range requests are enabled PDF.js will automatically keep
   * fetching more data even if it isn't needed to display the current page.
   * The default value is `false`.
   *
   * NOTE: It is also necessary to disable streaming, see above, in order for
   * disabling of pre-fetching to work correctly.
   */
  disableAutoFetch?: boolean | undefined;
  /**
   * - Enables special hooks for debugging PDF.js
   * (see `web/debugger.js`). The default value is `false`.
   */
  pdfBug?: boolean | undefined;
  /**
   * - The factory that will be used when
   * creating canvases. The default value is {DOMCanvasFactory}.
   */
  CanvasFactory?: object | undefined;
  /**
   * - The factory that will be used to
   * create SVG filters when rendering some images on the main canvas.
   * The default value is {DOMFilterFactory}.
   */
  FilterFactory?: object | undefined;
  /**
   * - The factory that will be used when
   * falling back to reading built-in CMap files, standard font files,
   * and wasm files in the main-thread.
   * The default value is {DOMBinaryDataFactory}.
   */
  BinaryDataFactory?: object | undefined;
  /**
   * - Enables hardware acceleration for
   * rendering. The default value is `false`.
   */
  enableHWA?: boolean | undefined;
  /**
   * - The pages mapper that will be used to map
   * page ids and page numbers. It's used when the page order is changed or some
   * pages are removed, cloned, etc.
   */
  pagesMapper?: object | undefined;
  /**
   * - Disables worker rendering.
   * Worker rendering requires `GlobalWorkerOptions.rendererSrc` or a nonempty
   * `GlobalWorkerOptions.rendererPorts` array. If unavailable or initialization
   * fails, pages render on the main thread. The default is `false`.
   */
  disableWorkerRendering?: boolean | undefined;
};
type OnProgressParameters$1 = {
  /**
   * - Currently loaded number of bytes.
   */
  loaded: number;
  /**
   * - Total number of bytes in the PDF file.
   */
  total: number;
  /**
   * - Currently loaded percentage, as an integer value
   * in the [0, 100] range. If `total` is undefined, the percentage is `NaN`.
   */
  percent: number;
};
/**
 * Page getViewport parameters.
 */
type GetViewportParameters = {
  /**
   * - The desired scale of the viewport.
   */
  scale: number;
  /**
   * - The desired rotation, in degrees, of
   * the viewport. If omitted it defaults to the page rotation.
   */
  rotation?: number | undefined;
  /**
   * - The horizontal, i.e. x-axis, offset.
   * The default value is `0`.
   */
  offsetX?: number | undefined;
  /**
   * - The vertical, i.e. y-axis, offset.
   * The default value is `0`.
   */
  offsetY?: number | undefined;
  /**
   * - If true, the y-axis will not be
   * flipped. The default value is `false`.
   */
  dontFlip?: boolean | undefined;
};
/**
 * Page getTextContent parameters.
 */
type getTextContentParameters = {
  /**
   * - When true include marked
   * content items in the items array of TextContent. The default is `false`.
   */
  includeMarkedContent?: boolean | undefined;
  /**
   * - When true the text is *not*
   * normalized in the worker-thread. The default is `false`.
   */
  disableNormalization?: boolean | undefined;
};
/**
 * Page text content.
 */
type TextContent = {
  /**
   * - Array of
   * {@link TextItem} and {@link TextMarkedContent} objects. TextMarkedContent
   * items are included when includeMarkedContent is true.
   */
  items: Array<TextItem | TextMarkedContent>;
  /**
   * - {@link TextStyle} objects,
   * indexed by font name.
   */
  styles: Record<string, TextStyle>;
  /**
   * - The document /Lang attribute.
   */
  lang: string | null;
};
/**
 * Page text content part.
 */
type TextItem = {
  /**
   * - Text content.
   */
  str: string;
  /**
   * - Text direction: 'ttb', 'ltr' or 'rtl'.
   */
  dir: string;
  /**
   * - Transformation matrix.
   */
  transform: Array<any>;
  /**
   * - Width in device space.
   */
  width: number;
  /**
   * - Height in device space.
   */
  height: number;
  /**
   * - Font name used by PDF.js for converted font.
   */
  fontName: string;
  /**
   * - Indicating if the text content is followed by a
   * line-break.
   */
  hasEOL: boolean;
};
/**
 * Page text marked content part.
 */
type TextMarkedContent = {
  /**
   * - Either 'beginMarkedContent',
   * 'beginMarkedContentProps', or 'endMarkedContent'.
   */
  type: string;
  /**
   * - The marked content identifier. Only used for type
   * 'beginMarkedContentProps'.
   */
  id: string;
};
/**
 * Text style.
 */
type TextStyle = {
  /**
   * - Font ascent.
   */
  ascent: number;
  /**
   * - Font descent.
   */
  descent: number;
  /**
   * - Whether or not the text is in vertical mode.
   */
  vertical: boolean;
  /**
   * - The possible font family.
   */
  fontFamily: string;
};
/**
 * Page annotation parameters.
 */
type GetAnnotationsParameters = {
  /**
   * - Determines the annotations that are fetched,
   * can be 'display' (viewable annotations), 'print' (printable annotations),
   * or 'any' (all annotations). The default value is 'display'.
   */
  intent?: string | undefined;
};
/**
 * Page render parameters.
 */
type RenderParameters = {
  /**
   * - A DOM Canvas object. The default
   * value is the canvas associated with the `canvasContext` parameter if no
   * value is provided explicitly.
   */
  canvas: HTMLCanvasElement | null;
  /**
   * - Rendering viewport obtained by calling
   * the `PDFPageProxy.getViewport` method.
   */
  viewport: PageViewport$1;
  /**
   * - 2D context of a DOM
   * Canvas object for backwards compatibility; it is recommended to use the
   * `canvas` parameter instead.
   * If the context must absolutely be used to render the page, the canvas must
   * be null.
   */
  canvasContext?: CanvasRenderingContext2D | undefined;
  /**
   * - Rendering intent, can be 'display', 'print',
   * or 'any'. The default value is 'display'.
   */
  intent?: string | undefined;
  /**
   * Controls which annotations are rendered
   * onto the canvas, for annotations with appearance-data; the values from
   * {@link AnnotationMode} should be used. The following values are supported:
   * - `AnnotationMode.DISABLE`, which disables all annotations.
   * - `AnnotationMode.ENABLE`, which includes all possible annotations (thus
   * it also depends on the `intent`-option, see above).
   * - `AnnotationMode.ENABLE_FORMS`, which excludes annotations that contain
   * interactive form elements (those will be rendered in the display layer).
   * - `AnnotationMode.ENABLE_STORAGE`, which includes all possible annotations
   * (as above) but where interactive form elements are updated with data
   * from the {@link AnnotationStorage}-instance; useful e.g. for printing.
   * The default value is `AnnotationMode.ENABLE`.
   */
  annotationMode?: number | undefined;
  /**
   * - Additional transform, applied just
   * before viewport transform.
   */
  transform?: any[] | undefined;
  /**
   * - Background
   * to use for the canvas.
   * Any valid `canvas.fillStyle` can be used: a `DOMString` parsed as CSS
   * <color> value, a `CanvasGradient` object (a linear or radial gradient) or
   * a `CanvasPattern` object (a repetitive image). The default value is
   * 'rgb(255,255,255)'.
   *
   * NOTE: This option may be partially, or completely, ignored when the
   * `pageColors`-option is used.
   */
  background?: string | CanvasGradient | CanvasPattern | undefined;
  /**
   * - Overwrites background and foreground colors
   * with user defined ones in order to improve readability in high contrast
   * mode.
   */
  pageColors?: object | undefined;
  /**
   * -
   * A promise that should resolve with an {@link OptionalContentConfig}created from `PDFDocumentProxy.getOptionalContentConfig`. If `null`,
   * the configuration will be fetched automatically with the default visibility
   * states set.
   */
  optionalContentConfigPromise?: Promise<OptionalContentConfig> | undefined;
  /**
   * - Map some
   * annotation ids with canvases used to render them.
   */
  annotationCanvasMap?: Map<string, HTMLCanvasElement> | undefined;
  printAnnotationStorage?: PrintAnnotationStorage | undefined;
  /**
   * - Render the page in editing mode.
   */
  isEditing?: boolean | undefined;
  /**
   * - Record the location of images in the PDF
   */
  recordImages?: boolean | undefined;
  /**
   * - Record the dependencies and bounding
   * boxes of all PDF operations that render onto the canvas.
   */
  recordOperations?: boolean | undefined;
  /**
   * - Emit partial renderings of the page
   * through `RenderTask.onFrame` while it is being drawn. Only has an effect
   * when the page is rendered in a renderer worker.
   */
  partialFrames?: boolean | undefined;
  /**
   * - If provided, only
   * run for which this function returns `true`.
   */
  operationsFilter?: OperationsFilter | undefined;
};
type OperationsFilter = (index: number, operatorList: PDFOperatorList) => boolean;
/**
 * Page getOperatorList parameters.
 */
type GetOperatorListParameters = {
  /**
   * - Rendering intent, can be 'display', 'print',
   * or 'any'. The default value is 'display'.
   */
  intent?: string | undefined;
  /**
   * Controls which annotations are included
   * in the operatorList, for annotations with appearance-data; the values from
   * {@link AnnotationMode} should be used. The following values are supported:
   * - `AnnotationMode.DISABLE`, which disables all annotations.
   * - `AnnotationMode.ENABLE`, which includes all possible annotations (thus
   * it also depends on the `intent`-option, see above).
   * - `AnnotationMode.ENABLE_FORMS`, which excludes annotations that contain
   * interactive form elements (those will be rendered in the display layer).
   * - `AnnotationMode.ENABLE_STORAGE`, which includes all possible annotations
   * (as above) but where interactive form elements are updated with data
   * from the {@link AnnotationStorage}-instance; useful e.g. for printing.
   * The default value is `AnnotationMode.ENABLE`.
   */
  annotationMode?: number | undefined;
  printAnnotationStorage?: PrintAnnotationStorage | undefined;
  /**
   * - Render the page in editing mode.
   */
  isEditing?: boolean | undefined;
};
/**
 * Structure tree node. The root node will have a role "Root".
 */
type StructTreeNode = {
  /**
   * - Array of
   * {@link StructTreeNode} and {@link StructTreeContent} objects.
   */
  children: Array<StructTreeNode | StructTreeContent>;
  /**
   * - element's role, already mapped if a role map exists
   * in the PDF.
   */
  role: string;
  /**
   * - A table header's structure element
   * identifier, i.e. its `ID` entry. Note that this is unrelated to the `id`
   * property of a {@link StructTreeContent} object.
   */
  structId?: string | undefined;
  /**
   * - The number of rows spanned by a table cell.
   */
  rowSpan?: number | undefined;
  /**
   * - The number of columns spanned by a table cell.
   */
  colSpan?: number | undefined;
  /**
   * - The `structId` values of the table
   * headers associated with a table cell.
   */
  headers?: string[] | undefined;
  /**
   * - The cells to which a table
   * header applies.
   */
  scope?: "Row" | "Column" | "Both" | undefined;
  /**
   * - An abbreviated version of a table header's
   * content.
   */
  short?: string | undefined;
  /**
   * - A summary of a table's purpose and structure.
   */
  summary?: string | undefined;
};
/**
 * Structure tree content.
 */
type StructTreeContent = {
  /**
   * - either "content" for page and stream structure
   * elements or "object" for object references.
   */
  type: string;
  /**
   * - unique id that will map to the text layer.
   */
  id: string;
};
/**
 * PDF page operator list.
 */
type PDFOperatorList = {
  /**
   * - Array containing the operator functions.
   */
  fnArray: Array<number>;
  /**
   * - Array containing the arguments of the
   * functions.
   */
  argsArray: Array<any>;
};
type PDFWorkerParameters = {
  /**
   * - The name of the worker.
   */
  name?: string | undefined;
  /**
   * - The `workerPort` object.
   */
  port?: Worker | undefined;
  /**
   * - Controls the logging level;
   * the constants from {@link VerbosityLevel} should be used.
   */
  verbosity?: number | undefined;
};
/** @type {string} */
export declare const build: string;
/**
 * @import {
 *   CatalogAttachmentContent,
 *   CatalogAttachment
 * } from "../core/catalog.js";
 */
/**
 * @typedef { Int8Array | Uint8Array | Uint8ClampedArray |
 *            Int16Array | Uint16Array |
 *            Int32Array | Uint32Array | Float32Array |
 *            Float64Array
 * } TypedArray
 */
/**
 * @typedef {object} RefProxy
 * @property {number} num
 * @property {number} gen
 */
/**
 * Document initialization / loading parameters object.
 * @typedef {object} DocumentInitParameters
 * @property {string | URL} [url] - The URL of the PDF.
 * @property {TypedArray | ArrayBuffer | Array<number> | string} [data] -
 *   Binary PDF data.
 *   Use TypedArrays (Uint8Array) to improve the memory usage. If PDF data is
 *   BASE64-encoded, use `atob()` to convert it to a binary string first.
 *
 *   NOTE: If TypedArrays are used they will generally be transferred to the
 *   worker-thread. This will help reduce main-thread memory usage, however
 *   it will take ownership of the TypedArrays.
 * @property {object} [httpHeaders] - Basic authentication headers.
 * @property {boolean} [withCredentials] - Indicates whether or not
 *   cross-site Access-Control requests should be made using credentials such
 *   as cookies or authorization headers. The default is `false`.
 * @property {string} [password] - For decrypting password-protected PDFs.
 * @property {PDFDataRangeTransport} [range] - Allows for using a custom range
 *   transport implementation.
 * @property {number} [rangeChunkSize] - Specify maximum number of bytes fetched
 *   per range request. The default value is 65536 (= 2^16).
 * @property {PDFWorker} [worker] - The worker that will be used for loading and
 *   parsing the PDF data.
 * @property {number} [verbosity] - Controls the logging level; the constants
 *   from {@link VerbosityLevel} should be used.
 * @property {string} [docBaseUrl] - The base URL of the document, used when
 *   attempting to recover valid absolute URLs for annotations, and outline
 *   items, that (incorrectly) only specify relative URLs.
 * @property {string} [cMapUrl] - The URL where the predefined Adobe CMaps are
 *   located. Include the trailing slash.
 * @property {boolean} [cMapPacked] - Specifies if the Adobe CMaps are binary
 *   packed or not. The default value is `true`.
 * @property {string} [iccUrl] - The URL where the predefined ICC profiles are
 *   located. Include the trailing slash.
 * @property {boolean} [useSystemFonts] - When `true`, fonts that aren't
 *   embedded in the PDF document will fallback to a system font.
 *   The default value is `true` in web environments and `false` in Node.js;
 *   unless `disableFontFace === true` in which case this defaults to `false`
 *   regardless of the environment (to prevent completely broken fonts).
 * @property {string} [standardFontDataUrl] - The URL where the standard font
 *   files are located. Include the trailing slash.
 * @property {string} [wasmUrl] - The URL where the wasm files are located.
 *   Include the trailing slash.
 * @property {boolean} [useWorkerFetch] - Enable using the Fetch API in the
 *   worker-thread when reading built-in CMap files, standard font files,
 *   and wasm files. If `true`, the `BinaryDataFactory` option is ignored.
 *   The default value is `true` in web environments and `false` in Node.js.
 * @property {boolean} [useWasm] - Attempt to use WebAssembly in order to
 *    improve e.g. image decoding performance.
 *    The default value is `true`.
 * @property {boolean} [stopAtErrors] - Reject certain promises, e.g.
 *   `getOperatorList`, `getTextContent`, and `RenderTask`, when the associated
 *   PDF data cannot be successfully parsed, instead of attempting to recover
 *   whatever possible of the data. The default value is `false`.
 * @property {number} [maxImageSize] - The maximum allowed image size in total
 *   pixels, i.e. width * height. Images above this value will not be rendered.
 *   Use -1 for no limit, which is also the default value.
 * @property {boolean} [isOffscreenCanvasSupported] - Determines if we can use
 *   `OffscreenCanvas` in the worker. Primarily used to improve performance of
 *   image conversion/rendering.
 *   The default value is `true` in web environments and `false` in Node.js.
 * @property {boolean} [isImageDecoderSupported] - Determines if we can use
 *   `ImageDecoder` in the worker. Primarily used to improve performance of
 *   image conversion/rendering.
 *   The default value is `true` in web environments and `false` in Node.js.
 * @property {number} [canvasMaxAreaInBytes] - The integer value is used to
 *   know when an image must be resized (uses `OffscreenCanvas` in the worker).
 *   If it's -1 then a possibly slow algorithm is used to guess the max value.
 * @property {boolean} [disableFontFace] - By default fonts are converted to
 *   OpenType fonts and loaded via the Font Loading API or `@font-face` rules.
 *   If disabled, fonts will be rendered using a built-in font renderer that
 *   constructs the glyphs with primitive path commands.
 *   The default value is `false` in web environments and `true` in Node.js.
 * @property {boolean} [fontExtraProperties] - Include additional properties,
 *   which are unused during rendering of PDF documents, when exporting the
 *   parsed font data from the worker-thread. This may be useful for debugging
 *   purposes (and backwards compatibility), but note that it will lead to
 *   increased memory usage. The default value is `false`.
 * @property {boolean} [enableXfa] - Render Xfa forms if any.
 *   The default value is `false`.
 * @property {HTMLDocument} [ownerDocument] - Specify an explicit document
 *   context to create elements with and to load resources, such as fonts,
 *   into. Defaults to the current document.
 *   NOTE: Worker rendering is disabled when this is set to a custom document.
 * @property {boolean} [disableRange] - Disable range request loading of PDF
 *   files. When enabled, and if the server supports partial content requests,
 *   then the PDF will be fetched in chunks. The default value is `false`.
 * @property {boolean} [disableStream] - Disable streaming of PDF file data.
 *   By default PDF.js attempts to load PDF files in chunks. The default value
 *   is `false`.
 * @property {boolean} [disableAutoFetch] - Disable pre-fetching of PDF file
 *   data. When range requests are enabled PDF.js will automatically keep
 *   fetching more data even if it isn't needed to display the current page.
 *   The default value is `false`.
 *
 *   NOTE: It is also necessary to disable streaming, see above, in order for
 *   disabling of pre-fetching to work correctly.
 * @property {boolean} [pdfBug] - Enables special hooks for debugging PDF.js
 *   (see `web/debugger.js`). The default value is `false`.
 * @property {object} [CanvasFactory] - The factory that will be used when
 *    creating canvases. The default value is {DOMCanvasFactory}.
 * @property {object} [FilterFactory] - The factory that will be used to
 *    create SVG filters when rendering some images on the main canvas.
 *    The default value is {DOMFilterFactory}.
 * @property {object} [BinaryDataFactory] - The factory that will be used when
 *   falling back to reading built-in CMap files, standard font files,
 *   and wasm files in the main-thread.
 *   The default value is {DOMBinaryDataFactory}.
 * @property {boolean} [enableHWA] - Enables hardware acceleration for
 *   rendering. The default value is `false`.
 * @property {object} [pagesMapper] - The pages mapper that will be used to map
 *   page ids and page numbers. It's used when the page order is changed or some
 *   pages are removed, cloned, etc.
 * @property {boolean} [disableWorkerRendering] - Disables worker rendering.
 *   Worker rendering requires `GlobalWorkerOptions.rendererSrc` or a nonempty
 *   `GlobalWorkerOptions.rendererPorts` array. If unavailable or initialization
 *   fails, pages render on the main thread. The default is `false`.
 */
/**
 * This is the main entry point for loading a PDF and interacting with it.
 *
 * NOTE: If a URL is used to fetch the PDF data a standard Fetch API call (or
 * XHR as fallback) is used, which means it must follow same origin rules,
 * e.g. no cross-domain requests without CORS.
 * @param {DocumentInitParameters} src - Parameter object.
 * @returns {PDFDocumentLoadingTask}
 */
export declare function getDocument(src?: DocumentInitParameters): PDFDocumentLoadingTask$1;
/**
 * Abstract class to support range requests file loading.
 *
 * NOTE: The TypedArrays passed to the constructor and relevant methods below
 * will generally be transferred to the worker-thread. This will help reduce
 * main-thread memory usage, however it will take ownership of the TypedArrays.
 */
export declare class PDFDataRangeTransport {
  /**
   * @param {number} length
   * @param {Uint8Array|null} initialData
   * @param {boolean} [progressiveDone]
   * @param {string} [contentDispositionFilename]
   */
  constructor(length: number, initialData: Uint8Array | null, progressiveDone?: boolean, contentDispositionFilename?: string);
  length: number;
  initialData: Uint8Array<ArrayBufferLike> | null;
  progressiveDone: boolean;
  contentDispositionFilename: string;
  /**
   * @param {number} begin
   * @param {Uint8Array|null} chunk
   */
  onDataRange(begin: number, chunk: Uint8Array | null): void;
  /**
   * @param {Uint8Array|null} chunk
   */
  onDataProgressiveRead(chunk: Uint8Array | null): void;
  onDataProgressiveDone(): void;
  transportReady(listener: any): void;
  /**
   * @param {number} begin
   * @param {number} end
   */
  requestDataRange(begin: number, end: number): void;
  abort(): void;
  #private;
}
/**
 * @typedef {object} OnProgressParameters
 * @property {number} loaded - Currently loaded number of bytes.
 * @property {number} total - Total number of bytes in the PDF file.
 * @property {number} percent - Currently loaded percentage, as an integer value
 *   in the [0, 100] range. If `total` is undefined, the percentage is `NaN`.
 */
/**
 * The loading task controls the operations required to load a PDF document
 * (such as network requests) and provides a way to listen for completion,
 * after which individual pages can be rendered.
 */
declare class PDFDocumentLoadingTask$1 {
  static #docId: number;
  /**
   * @private
   */
  private _capability;
  /**
   * Resolves once the load-time setup chain has settled, regardless of
   * outcome; used by `destroy()` to wait until `_transport` is either set
   * or definitely never going to be.
   * @private
   */
  private _setupCapability;
  /**
   * @private
   */
  private _transport;
  /**
   * @private
   */
  private _worker;
  /**
   * @private
   */
  private _rendererWorker;
  /**
   * Unique identifier for the document loading task.
   * @type {string}
   */
  docId: string;
  /**
   * Whether the loading task is destroyed or not.
   * @type {boolean}
   */
  destroyed: boolean;
  /**
   * Callback to request a password if a wrong or no password was provided.
   * The callback receives two parameters: a function that should be called
   * with the new password, and a reason (see {@link PasswordResponses}).
   * @type {Function}
   */
  onPassword: Function;
  /**
   * Callback to be able to monitor the loading progress of the PDF file
   * (necessary to implement e.g. a loading bar).
   * The callback receives an {@link OnProgressParameters} argument.
   * @type {Function}
   */
  onProgress: Function;
  /**
   * Promise for document loading task completion.
   * @type {Promise<PDFDocumentProxy>}
   */
  get promise(): Promise<PDFDocumentProxy$1>;
  /**
   * Abort all network requests and destroy the worker.
   * @returns {Promise<void>} A promise that is resolved when destruction is
   *   completed.
   */
  destroy(): Promise<void>;
  /**
   * Attempt to fetch the raw data of the PDF document, when e.g.
   *  - An exception was thrown during document initialization.
   *  - An `onPassword` callback is delaying initialization.
   * @returns {Promise<Uint8Array>}
   */
  getData(): Promise<Uint8Array>;
}
/**
 * Proxy to a `PDFDocument` in the worker thread.
 */
declare class PDFDocumentProxy$1 {
  constructor(pdfInfo: any, transport: any);
  _pdfInfo: any;
  _transport: any;
  /**
   * @type {PagesMapper} The pages mapper instance.
   */
  get pagesMapper(): PagesMapper;
  /**
   * @type {AnnotationStorage} Storage for annotation data in forms.
   */
  get annotationStorage(): AnnotationStorage;
  /**
   * @type {object} The canvas factory instance.
   */
  get canvasFactory(): object;
  /**
   * @type {object} The filter factory instance.
   */
  get filterFactory(): object;
  /**
   * @type {number} Total number of pages in the PDF file.
   */
  get numPages(): number;
  /**
   * @type {Array<string | null>} A (not guaranteed to be) unique ID to identify
   *   the PDF document.
   *   NOTE: The first element will always be defined for all PDF documents,
   *   whereas the second element is only defined for *modified* PDF documents.
   */
  get fingerprints(): Array<string | null>;
  /**
   * @type {boolean} True if only XFA form.
   */
  get isPureXfa(): boolean;
  /**
   * NOTE: This is (mostly) intended to support printing of XFA forms.
   * @type {object | null} An object representing a HTML tree structure
   *   to render the XFA, or `null` when no XFA form exists.
   */
  get allXfaHtml(): object | null;
  /**
   * @param {number} pageNumber - The page number to get. The first page is 1.
   * @returns {Promise<PDFPageProxy>} A promise that is resolved with
   *   a {@link PDFPageProxy} object.
   */
  getPage(pageNumber: number): Promise<PDFPageProxy$1>;
  /**
   * @param {RefProxy} ref - The page reference.
   * @returns {Promise<number>} A promise that is resolved with the page index,
   *   starting from zero, that is associated with the reference.
   */
  getPageIndex(ref: RefProxy): Promise<number>;
  /**
   * @returns {Promise<Map<string, Array<any>>>} A promise that is resolved
   *   with a mapping from named destinations to references.
   *
   * This can be slow for large documents. Use `getDestination` instead.
   */
  getDestinations(): Promise<Map<string, Array<any>>>;
  /**
   * @param {string} id - The named destination to get.
   * @returns {Promise<Array<any> | null>} A promise that is resolved with all
   *   information of the given named destination, or `null` when the named
   *   destination is not present in the PDF file.
   */
  getDestination(id: string): Promise<Array<any> | null>;
  /**
   * @returns {Promise<Array<string> | null>} A promise that is resolved with
   *   an {Array} containing the page labels that correspond to the page
   *   indexes, or `null` when no page labels are present in the PDF file.
   */
  getPageLabels(): Promise<Array<string> | null>;
  /**
   * @returns {Promise<string>} A promise that is resolved with a {string}
   *   containing the page layout name.
   */
  getPageLayout(): Promise<string>;
  /**
   * @returns {Promise<string>} A promise that is resolved with a {string}
   *   containing the page mode name.
   */
  getPageMode(): Promise<string>;
  /**
   * @returns {Promise<Map | null>} A promise that is resolved with a {Map}
   *   containing the viewer preferences, or `null` when no viewer preferences
   *   are present in the PDF file.
   */
  getViewerPreferences(): Promise<Map<any, any> | null>;
  /**
   * @returns {Promise<Map | null>} A promise that is resolved with a {Map}
   *   containing a destination or action, or `null` when no open action is
   *   present in the PDF.
   */
  getOpenAction(): Promise<Map<any, any> | null>;
  /**
   * @returns {Promise<Map<string, CatalogAttachment> | null>}
   *   Promise that is resolved with a lookup table for mapping named
   *   attachments to their content.
   */
  getAttachments(): Promise<Map<string, CatalogAttachment> | null>;
  /**
   * @param {string} id
   *   Unique attachment identifier (required).
   * @returns {Promise<CatalogAttachmentContent>}
   *   Promise that resolves to attachment content.
   */
  getAttachmentContent(id: string): Promise<CatalogAttachmentContent>;
  /**
   * @param {Set<number>} types - The annotation types to retrieve.
   * @param {Set<number>} pageIndexesToSkip
   * @returns {Promise<Array<object>>} A promise that is resolved with a list of
   *   annotations data.
   */
  getAnnotationsByType(types: Set<number>, pageIndexesToSkip: Set<number>): Promise<Array<object>>;
  /**
   * @returns {Promise<Map | null>} A promise that is resolved with a {Map} with
   *   the JavaScript actions:
   *     - from the name tree.
   *     - from A or AA entries in the catalog dictionary.
   *   , or `null` if no JavaScript exists.
   */
  getJSActions(): Promise<Map<any, any> | null>;
  /**
   * @typedef {object} OutlineNode
   * @property {string} title
   * @property {boolean} bold
   * @property {boolean} italic
   * @property {Uint8ClampedArray} color - The color in RGB format to use for
   *   display purposes.
   * @property {string | Array<any> | null} dest
   * @property {string | null} url
   * @property {string | undefined} unsafeUrl
   * @property {boolean | undefined} newWindow
   * @property {number | undefined} count
   * @property {Array<OutlineNode>} items
   */
  /**
   * @returns {Promise<Array<OutlineNode>>} A promise that is resolved with an
   *   {Array} that is a tree outline (if it has one) of the PDF file.
   */
  getOutline(): Promise<Array<{
    title: string;
    bold: boolean;
    italic: boolean;
    /**
     * - The color in RGB format to use for
     * display purposes.
     */
    color: Uint8ClampedArray;
    dest: string | Array<any> | null;
    url: string | null;
    unsafeUrl: string | undefined;
    newWindow: boolean | undefined;
    count: number | undefined;
    items: Array< /*elided*/ any>;
  }>>;
  /**
   * @typedef {object} GetOptionalContentConfigParameters
   * @property {string} [intent] - Determines the optional content groups that
   *   are visible by default; valid values are:
   *    - 'display' (viewable groups).
   *    - 'print' (printable groups).
   *    - 'any' (all groups).
   *   The default value is 'display'.
   */
  /**
   * @param {GetOptionalContentConfigParameters} [params] - Optional content
   *   config parameters.
   * @returns {Promise<OptionalContentConfig>} A promise that is resolved with
   *   an {@link OptionalContentConfig} that contains all the optional content
   *   groups (assuming that the document has any).
   */
  getOptionalContentConfig({ intent }?: {
    /**
     * - Determines the optional content groups that
     * are visible by default; valid values are:
     * - 'display' (viewable groups).
     * - 'print' (printable groups).
     * - 'any' (all groups).
     * The default value is 'display'.
     */
    intent?: string | undefined;
  }): Promise<OptionalContentConfig>;
  /**
   * @returns {Promise<Set<number> | null>} A promise that is resolved with
   *   a {Set} that contains the permission flags for the PDF document,
   *   or `null` when no permissions are present in the PDF file.
   */
  getPermissions(): Promise<Set<number> | null>;
  /**
   * @returns {Promise<{info: object, metadata: Metadata}>} A promise that is
   *   resolved with an {Object} that has `info` and `metadata` properties.
   *   `info` is an {Object} filled with anything available in the information
   *   dictionary and similarly `metadata` is a {Metadata} object with
   *   information from the metadata section of the PDF.
   */
  getMetadata(): Promise<{
    info: object;
    metadata: Metadata;
  }>;
  /**
   * @typedef {object} MarkInfo
   * Properties correspond to Table 321 of the PDF 32000-1:2008 spec.
   * @property {boolean} Marked
   * @property {boolean} UserProperties
   * @property {boolean} Suspects
   */
  /**
   * @returns {Promise<MarkInfo | null>} A promise that is resolved with
   *   a {MarkInfo} object that contains the MarkInfo flags for the PDF
   *   document, or `null` when no MarkInfo values are present in the PDF file.
   */
  getMarkInfo(): Promise<{
    Marked: boolean;
    UserProperties: boolean;
    Suspects: boolean;
  } | null>;
  /**
   * @returns {Promise<Uint8Array>} A promise that is resolved with a
   *   {Uint8Array} containing the raw data of the PDF document.
   */
  getData(): Promise<Uint8Array>;
  /**
   * @param {function(Array<object>): Promise<Uint8Array | null>} [printToPDF] -
   *   Firefox-only platform appearance renderer. It receives ordered
   *   `{ data }` entries and returns a PDF with one page per entry, or `null`.
   *   Each page must place its appearance in
   *   `[0, 0, data.width, data.height]`, with dimensions in points.
   * @returns {Promise<Uint8Array<ArrayBuffer>>} A promise that is
   *   resolved with a {Uint8Array<ArrayBuffer>} containing the
   *   full data of the saved document.
   */
  saveDocument(printToPDF?: (arg0: Array<object>) => Promise<Uint8Array | null>): Promise<Uint8Array<ArrayBuffer>>;
  /**
   * @typedef {object} PageInfo
   * @property {null|Uint8Array} [document]
   * @property {ImageBitmap} [image] Image to insert as a synthetic page.
   * @property {Array<Array<number>|number>} [includePages]
   *  included ranges or indices.
   * @property {Array<Array<number>|number>} [excludePages]
   *  excluded ranges or indices.
   * @property {Array<number>} [pageIndices] Explicit 0-based positions in the
   *  final document for pages contributed by this entry. If shorter than the
   *  filtered page list, the remaining pages are placed in the first free
   *  slots at extraction time. Positions must not overlap with those of
   *  other entries, and the union of all explicit/auto-filled positions
   *  across the call must form a dense `[0, N)` range (where `N` is the
   *  total page count of the final document) — sparse layouts leave empty
   *  slots and are not supported. Cannot be combined with `insertAfter` on
   *  the same entry, and must fully cover the filtered page list when any
   *  entry in the same call specifies `insertAfter` (partial arrays are
   *  rejected in that case).
   * @property {number} [insertAfter] 0-based index in the base sequential
   *  sequence (the concatenation of entries that have neither `pageIndices`
   *  nor `insertAfter`) after which to insert the pages. When every
   *  contributing entry carries explicit `pageIndices`, this is interpreted
   *  against that explicit layout instead, shifting any existing positions
   *  beyond the insertion point to make room. Use `-1` to insert before
   *  everything. Values beyond the current layout are clamped so the pages
   *  are appended at the end. Cannot be combined with `pageIndices` on the
   *  same entry.
   */
  /**
   * @param {Array<PageInfo>} pageInfos - The pages to extract.
   * @param {Int32Array} [copyLevels] - For each viewer page, its rank among the
   *  extracted pages sharing the same source page, or -1 if it isn't extracted.
   *  This routes editor annotations when the viewer contains multiple copies
   *  of a source page.
   * @returns {Promise<Uint8Array>} A promise that is resolved with a
   *   {Uint8Array} containing the full data of the saved document.
   */
  extractPages(pageInfos: Array<{
    document?: Uint8Array<ArrayBufferLike> | null | undefined;
    /**
     * Image to insert as a synthetic page.
     */
    image?: ImageBitmap | undefined;
    /**
     * included ranges or indices.
     */
    includePages?: (number | number[])[] | undefined;
    /**
     * excluded ranges or indices.
     */
    excludePages?: (number | number[])[] | undefined;
    /**
     * Explicit 0-based positions in the
     * final document for pages contributed by this entry. If shorter than the
     * filtered page list, the remaining pages are placed in the first free
     * slots at extraction time. Positions must not overlap with those of
     * other entries, and the union of all explicit/auto-filled positions
     * across the call must form a dense `[0, N)` range (where `N` is the
     * total page count of the final document) — sparse layouts leave empty
     * slots and are not supported. Cannot be combined with `insertAfter` on
     * the same entry, and must fully cover the filtered page list when any
     * entry in the same call specifies `insertAfter` (partial arrays are
     * rejected in that case).
     */
    pageIndices?: number[] | undefined;
    /**
     * 0-based index in the base sequential
     * sequence (the concatenation of entries that have neither `pageIndices`
     * nor `insertAfter`) after which to insert the pages. When every
     * contributing entry carries explicit `pageIndices`, this is interpreted
     * against that explicit layout instead, shifting any existing positions
     * beyond the insertion point to make room. Use `-1` to insert before
     * everything. Values beyond the current layout are clamped so the pages
     * are appended at the end. Cannot be combined with `pageIndices` on the
     * same entry.
     */
    insertAfter?: number | undefined;
  }>, copyLevels?: Int32Array): Promise<Uint8Array>;
  /**
   * @returns {Promise<{ length: number }>} A promise that is resolved when the
   *   document's data is loaded. It is resolved with an {Object} that contains
   *   the `length` property that indicates size of the PDF data in bytes.
   */
  getDownloadInfo(): Promise<{
    length: number;
  }>;
  /**
   * Cleans up resources allocated by the document on both the main and worker
   * threads.
   *
   * NOTE: Do not, under any circumstances, call this method when rendering is
   * currently ongoing since that may lead to rendering errors.
   * @param {boolean} [keepLoadedFonts] - Let fonts remain attached to the DOM.
   *   NOTE: This will increase persistent memory usage, hence don't use this
   *   option unless absolutely necessary. The default value is `false`.
   * @returns {Promise} A promise that is resolved when clean-up has finished.
   */
  cleanup(keepLoadedFonts?: boolean): Promise<any>;
  /**
   * @param {RefProxy} ref - The page reference.
   * @returns {number | null} The page number, if it's cached.
   */
  cachedPageNumber(ref: RefProxy): number | null;
  /**
   * @type {DocumentInitParameters} A subset of the current
   *   {DocumentInitParameters}, which are needed in the viewer.
   */
  get loadingParams(): DocumentInitParameters;
  /**
   * @type {PDFDocumentLoadingTask} The loadingTask for the current document.
   */
  get loadingTask(): PDFDocumentLoadingTask$1;
  /**
   * @returns {Promise<Map<string, Array<object>> | null>} A promise that is
   *   resolved with a {Map} containing /AcroForm field data for the JS sandbox,
   *   or `null` when no field data is present in the PDF file.
   */
  getFieldObjects(): Promise<Map<string, Array<object>> | null>;
  /**
   * @returns {Promise<Array<object> | null>} A promise that is resolved
   *   with an {Array} of digital signature metadata (signerName, reason,
   *   signingTime, byteRange, subFilter, …), or `null` when the document
   *   has no signatures. The PKCS#7 blob and signed-data byte spans
   *   needed for verification are fetched separately via
   *   {@link PDFDocumentProxy.getSignatureData} so they don't ride the
   *   worker boundary unless verification is actually requested.
   */
  getSignatures(): Promise<Array<object> | null>;
  /**
   * @param {string} id Signature `id` from a {@link getSignatures} entry.
   * @returns {Promise<{ data: Uint8Array[], pkcs7: Uint8Array } | null>}
   *   The byte payload needed to verify the signature, or `null` if the
   *   id is unknown.
   */
  getSignatureData(id: string): Promise<{
    data: Uint8Array[];
    pkcs7: Uint8Array;
  } | null>;
  /**
   * @returns {Promise<boolean>} A promise that is resolved with `true`
   *   if some /AcroForm fields have JavaScript actions.
   */
  hasJSActions(): Promise<boolean>;
  /**
   * @returns {Promise<Array<string> | null>} A promise that is resolved with an
   *   {Array<string>} containing IDs of annotations that have a calculation
   *   action, or `null` when no such annotations are present in the PDF file.
   */
  getCalculationOrderIds(): Promise<Array<string> | null>;
}
/**
 * Page getViewport parameters.
 * @typedef {object} GetViewportParameters
 * @property {number} scale - The desired scale of the viewport.
 * @property {number} [rotation] - The desired rotation, in degrees, of
 *   the viewport. If omitted it defaults to the page rotation.
 * @property {number} [offsetX] - The horizontal, i.e. x-axis, offset.
 *   The default value is `0`.
 * @property {number} [offsetY] - The vertical, i.e. y-axis, offset.
 *   The default value is `0`.
 * @property {boolean} [dontFlip] - If true, the y-axis will not be
 *   flipped. The default value is `false`.
 */
/**
 * Page getTextContent parameters.
 * @typedef {object} getTextContentParameters
 * @property {boolean} [includeMarkedContent] - When true include marked
 *   content items in the items array of TextContent. The default is `false`.
 * @property {boolean} [disableNormalization] - When true the text is *not*
 *   normalized in the worker-thread. The default is `false`.
 */
/**
 * Page text content.
 * @typedef {object} TextContent
 * @property {Array<TextItem | TextMarkedContent>} items - Array of
 *   {@link TextItem} and {@link TextMarkedContent} objects. TextMarkedContent
 *   items are included when includeMarkedContent is true.
 * @property {Record<string, TextStyle>} styles - {@link TextStyle} objects,
 *   indexed by font name.
 * @property {string | null} lang - The document /Lang attribute.
 */
/**
 * Page text content part.
 * @typedef {object} TextItem
 * @property {string} str - Text content.
 * @property {string} dir - Text direction: 'ttb', 'ltr' or 'rtl'.
 * @property {Array<any>} transform - Transformation matrix.
 * @property {number} width - Width in device space.
 * @property {number} height - Height in device space.
 * @property {string} fontName - Font name used by PDF.js for converted font.
 * @property {boolean} hasEOL - Indicating if the text content is followed by a
 *   line-break.
 */
/**
 * Page text marked content part.
 * @typedef {object} TextMarkedContent
 * @property {string} type - Either 'beginMarkedContent',
 *   'beginMarkedContentProps', or 'endMarkedContent'.
 * @property {string} id - The marked content identifier. Only used for type
 *   'beginMarkedContentProps'.
 */
/**
 * Text style.
 * @typedef {object} TextStyle
 * @property {number} ascent - Font ascent.
 * @property {number} descent - Font descent.
 * @property {boolean} vertical - Whether or not the text is in vertical mode.
 * @property {string} fontFamily - The possible font family.
 */
/**
 * Page annotation parameters.
 * @typedef {object} GetAnnotationsParameters
 * @property {string} [intent] - Determines the annotations that are fetched,
 *   can be 'display' (viewable annotations), 'print' (printable annotations),
 *   or 'any' (all annotations). The default value is 'display'.
 */
/**
 * Page render parameters.
 * @typedef {object} RenderParameters
 * @property {HTMLCanvasElement|null} canvas - A DOM Canvas object. The default
 *   value is the canvas associated with the `canvasContext` parameter if no
 *   value is provided explicitly.
 * @property {PageViewport} viewport - Rendering viewport obtained by calling
 *   the `PDFPageProxy.getViewport` method.
 * @property {CanvasRenderingContext2D} [canvasContext] - 2D context of a DOM
 *   Canvas object for backwards compatibility; it is recommended to use the
 *   `canvas` parameter instead.
 *   If the context must absolutely be used to render the page, the canvas must
 *   be null.
 * @property {string} [intent] - Rendering intent, can be 'display', 'print',
 *   or 'any'. The default value is 'display'.
 * @property {number} [annotationMode] Controls which annotations are rendered
 *   onto the canvas, for annotations with appearance-data; the values from
 *   {@link AnnotationMode} should be used. The following values are supported:
 *    - `AnnotationMode.DISABLE`, which disables all annotations.
 *    - `AnnotationMode.ENABLE`, which includes all possible annotations (thus
 *      it also depends on the `intent`-option, see above).
 *    - `AnnotationMode.ENABLE_FORMS`, which excludes annotations that contain
 *      interactive form elements (those will be rendered in the display layer).
 *    - `AnnotationMode.ENABLE_STORAGE`, which includes all possible annotations
 *      (as above) but where interactive form elements are updated with data
 *      from the {@link AnnotationStorage}-instance; useful e.g. for printing.
 *   The default value is `AnnotationMode.ENABLE`.
 * @property {Array<any>} [transform] - Additional transform, applied just
 *   before viewport transform.
 * @property {CanvasGradient | CanvasPattern | string} [background] - Background
 *   to use for the canvas.
 *   Any valid `canvas.fillStyle` can be used: a `DOMString` parsed as CSS
 *   <color> value, a `CanvasGradient` object (a linear or radial gradient) or
 *   a `CanvasPattern` object (a repetitive image). The default value is
 *   'rgb(255,255,255)'.
 *
 *   NOTE: This option may be partially, or completely, ignored when the
 *   `pageColors`-option is used.
 * @property {object} [pageColors] - Overwrites background and foreground colors
 *   with user defined ones in order to improve readability in high contrast
 *   mode.
 * @property {Promise<OptionalContentConfig>} [optionalContentConfigPromise] -
 *   A promise that should resolve with an {@link OptionalContentConfig}
 *   created from `PDFDocumentProxy.getOptionalContentConfig`. If `null`,
 *   the configuration will be fetched automatically with the default visibility
 *   states set.
 * @property {Map<string, HTMLCanvasElement>} [annotationCanvasMap] - Map some
 *   annotation ids with canvases used to render them.
 * @property {PrintAnnotationStorage} [printAnnotationStorage]
 * @property {boolean} [isEditing] - Render the page in editing mode.
 * @property {boolean} [recordImages] - Record the location of images in the PDF
 * @property {boolean} [recordOperations] - Record the dependencies and bounding
 *   boxes of all PDF operations that render onto the canvas.
 * @property {boolean} [partialFrames] - Emit partial renderings of the page
 *   through `RenderTask.onFrame` while it is being drawn. Only has an effect
 *   when the page is rendered in a renderer worker.
 * @property {OperationsFilter} [operationsFilter] - If provided, only
 *   run for which this function returns `true`.
 */
/**
 * @callback OperationsFilter
 * @param {number} index - The index of the operation.
 * @param {PDFOperatorList} operatorList - The page operator list.
 * @returns {boolean} If false, the operation is ignored.
 */
/**
 * Page getOperatorList parameters.
 * @typedef {object} GetOperatorListParameters
 * @property {string} [intent] - Rendering intent, can be 'display', 'print',
 *   or 'any'. The default value is 'display'.
 * @property {number} [annotationMode] Controls which annotations are included
 *   in the operatorList, for annotations with appearance-data; the values from
 *   {@link AnnotationMode} should be used. The following values are supported:
 *    - `AnnotationMode.DISABLE`, which disables all annotations.
 *    - `AnnotationMode.ENABLE`, which includes all possible annotations (thus
 *      it also depends on the `intent`-option, see above).
 *    - `AnnotationMode.ENABLE_FORMS`, which excludes annotations that contain
 *      interactive form elements (those will be rendered in the display layer).
 *    - `AnnotationMode.ENABLE_STORAGE`, which includes all possible annotations
 *      (as above) but where interactive form elements are updated with data
 *      from the {@link AnnotationStorage}-instance; useful e.g. for printing.
 *   The default value is `AnnotationMode.ENABLE`.
 * @property {PrintAnnotationStorage} [printAnnotationStorage]
 * @property {boolean} [isEditing] - Render the page in editing mode.
 */
/**
 * Structure tree node. The root node will have a role "Root".
 * @typedef {object} StructTreeNode
 * @property {Array<StructTreeNode | StructTreeContent>} children - Array of
 *   {@link StructTreeNode} and {@link StructTreeContent} objects.
 * @property {string} role - element's role, already mapped if a role map exists
 * in the PDF.
 * @property {string} [structId] - A table header's structure element
 *   identifier, i.e. its `ID` entry. Note that this is unrelated to the `id`
 *   property of a {@link StructTreeContent} object.
 * @property {number} [rowSpan] - The number of rows spanned by a table cell.
 * @property {number} [colSpan] - The number of columns spanned by a table cell.
 * @property {Array<string>} [headers] - The `structId` values of the table
 *   headers associated with a table cell.
 * @property {"Row" | "Column" | "Both"} [scope] - The cells to which a table
 *   header applies.
 * @property {string} [short] - An abbreviated version of a table header's
 *   content.
 * @property {string} [summary] - A summary of a table's purpose and structure.
 */
/**
 * Structure tree content.
 * @typedef {object} StructTreeContent
 * @property {string} type - either "content" for page and stream structure
 *   elements or "object" for object references.
 * @property {string} id - unique id that will map to the text layer.
 */
/**
 * PDF page operator list.
 * @typedef {object} PDFOperatorList
 * @property {Array<number>} fnArray - Array containing the operator functions.
 * @property {Array<any>} argsArray - Array containing the arguments of the
 *   functions.
 */
/**
 * Proxy to a `PDFPage` in the worker thread.
 */
declare class PDFPageProxy$1 {
  static #idCounter: number;
  constructor(pageIndex: any, pageInfo: any, transport: any, pagesMapper: any, pdfBug?: boolean);
  _pageIndex: any;
  _id: number;
  _pageInfo: any;
  _transport: any;
  _stats: StatTimer | null;
  _pdfBug: boolean;
  /** @type {PDFObjects} */
  commonObjs: PDFObjects;
  objs: PDFObjects;
  _intentStates: Map<any, any>;
  destroyed: boolean;
  recordedBBoxes: any;
  imageCoordinates: any;
  clone(id: any): PDFPageProxy$1;
  /**
   * @param {number} value - The page number to set. First page is 1.
   */
  set pageNumber(value: number);
  /**
   * @type {number} Page number of the page. First page is 1.
   */
  get pageNumber(): number;
  /**
   * @type {number} The number of degrees the page is rotated clockwise.
   */
  get rotate(): number;
  /**
   * @type {RefProxy | null} The reference that points to this page.
   */
  get ref(): RefProxy | null;
  /**
   * @type {number} The default size of units in 1/72nds of an inch.
   */
  get userUnit(): number;
  /**
   * @type {Array<number>} An array of the visible portion of the PDF page in
   *   user space units [x1, y1, x2, y2].
   */
  get view(): Array<number>;
  /**
   * @param {GetViewportParameters} params - Viewport parameters.
   * @returns {PageViewport} Contains 'width' and 'height' properties
   *   along with transforms required for rendering.
   */
  getViewport({ scale, rotation, offsetX, offsetY, dontFlip }?: GetViewportParameters): PageViewport$1;
  /**
   * @param {GetAnnotationsParameters} [params] - Annotation parameters.
   * @returns {Promise<Array<any>>} A promise that is resolved with an
   *   {Array} of the annotation objects.
   */
  getAnnotations({ intent }?: GetAnnotationsParameters): Promise<Array<any>>;
  /**
   * @returns {Promise<Map | null>} A promise that is resolved with a {Map} with
   *   the JavaScript actions, or `null` if no JavaScript exists.
   */
  getJSActions(): Promise<Map<any, any> | null>;
  /**
   * @type {object} The filter factory instance.
   */
  get filterFactory(): object;
  /**
   * @type {boolean} True if only XFA form.
   */
  get isPureXfa(): boolean;
  /**
   * @returns {Promise<object | null>} A promise that is resolved with
   *   an {Object} with a fake DOM object (a tree structure where elements
   *   are {Object} with a name, attributes (class, style, ...), value and
   *   children, very similar to a HTML DOM tree), or `null` if no XFA exists.
   */
  getXfa(): Promise<object | null>;
  /**
   * Begins the process of rendering a page to the desired context.
   * @param {RenderParameters} params - Page render parameters.
   * @returns {RenderTask} An object that contains a promise that is
   *   resolved when the page finishes rendering.
   */
  render({ canvasContext, canvas, viewport, intent, annotationMode, transform, background, optionalContentConfigPromise, annotationCanvasMap, pageColors, printAnnotationStorage, isEditing, recordImages, recordOperations, partialFrames, operationsFilter }: RenderParameters): RenderTask$1;
  /**
   * @param {GetOperatorListParameters} params - Page getOperatorList
   *   parameters.
   * @returns {Promise<PDFOperatorList>} A promise resolved with an
   *   {@link PDFOperatorList} object that represents the page's operator list.
   */
  getOperatorList({ intent, annotationMode, printAnnotationStorage, isEditing }?: GetOperatorListParameters): Promise<PDFOperatorList>;
  /**
   * NOTE: All occurrences of whitespace will be replaced by
   * standard spaces (0x20).
   * @param {getTextContentParameters} params - getTextContent parameters.
   * @returns {ReadableStream} Stream for reading text content chunks.
   */
  streamTextContent({ includeMarkedContent, disableNormalization }?: getTextContentParameters): ReadableStream;
  /**
   * NOTE: All occurrences of whitespace will be replaced by
   * standard spaces (0x20).
   * @param {getTextContentParameters} params - getTextContent parameters.
   * @returns {Promise<TextContent>} A promise that is resolved with a
   *   {@link TextContent} object that represents the page's text content.
   */
  getTextContent(params?: getTextContentParameters): Promise<TextContent>;
  /**
   * @returns {Promise<StructTreeNode>} A promise that is resolved with a
   *   {@link StructTreeNode} object that represents the page's structure tree,
   *   or `null` when no structure tree is present for the current page.
   */
  getStructTree(): Promise<StructTreeNode>;
  /**
   * Destroys the page object.
   * @private
   */
  private _destroy;
  /**
   * Cleans up resources allocated by the page.
   * @param {boolean} [resetStats] - Reset page stats, if enabled.
   *   The default value is `false`.
   * @returns {boolean} Indicates if clean-up was successfully run.
   */
  cleanup(resetStats?: boolean): boolean;
  /**
   * @private
   */
  private _startRenderPage;
  /**
   * @private
   */
  private _renderPageChunk;
  /**
   * @private
   */
  private _pumpOperatorList;
  /**
   * @private
   */
  private _abortOperatorList;
  /**
   * @type {StatTimer | null} Returns page stats, if enabled; returns `null`
   *   otherwise.
   */
  get stats(): StatTimer | null;
  #private;
}
/**
 * @typedef {object} PDFWorkerParameters
 * @property {string} [name] - The name of the worker.
 * @property {Worker} [port] - The `workerPort` object.
 * @property {number} [verbosity] - Controls the logging level;
 *   the constants from {@link VerbosityLevel} should be used.
 */
/**
 * PDF.js web worker abstraction that controls the instantiation of PDF
 * documents. Message handlers are used to pass information from the main
 * thread to the worker thread and vice versa. If the creation of a web
 * worker is not possible, a "fake" worker will be used instead.
 * @param {PDFWorkerParameters} params - The worker initialization parameters.
 */
export declare class PDFWorker {
  static #fakeWorkerId: number;
  static #isWorkerDisabled: boolean;
  static #workerPorts: WeakMap<object, any>;
  /**
   * @param {PDFWorkerParameters} params - The worker initialization parameters.
   * @returns {PDFWorker}
   */
  static create(params: PDFWorkerParameters): PDFWorker;
  /**
   * The current `workerSrc`, when it exists.
   * @type {string}
   */
  static get workerSrc(): string;
  static get #mainThreadWorkerMessageHandler(): any;
  static get _setupFakeWorkerGlobal(): any;
  constructor({ name, port, verbosity }?: {
    name?: null | undefined;
    port?: null | undefined;
    verbosity?: number | undefined;
  });
  name: any;
  destroyed: boolean;
  verbosity: number;
  /**
   * Promise for worker initialization completion.
   * @type {Promise<void>}
   */
  get promise(): Promise<void>;
  /**
   * The current `workerPort`, when it exists.
   * @type {Worker}
   */
  get port(): Worker;
  /**
   * The current MessageHandler-instance.
   * @type {MessageHandler}
   */
  get messageHandler(): MessageHandler;
  /**
   * Destroys the worker instance.
   */
  destroy(): void;
  #private;
}
/**
 * Allows controlling of the rendering tasks.
 */
declare class RenderTask$1 {
  constructor(internalRenderTask: any);
  _internalRenderTask: null;
  /**
   * Callback for incremental rendering -- a function that will be called
   * each time the rendering is paused.  To continue rendering call the
   * function that is the first argument to the callback.
   * @type {Function}
   */
  onContinue: Function;
  /**
   * A function that will be synchronously called when the rendering tasks
   * finishes with an error (either because of an actual error, or because the
   * rendering is cancelled).
   * @type {Function}
   * @param {Error} error
   */
  onError: Function;
  /**
   * Callback invoked after a frame from the renderer worker has been drawn
   * onto the canvas, including the final one.
   * @type {Function}
   */
  onFrame: Function;
  /**
   * Promise for rendering task completion.
   * @type {Promise<void>}
   */
  get promise(): Promise<void>;
  /**
   * Cancels the rendering task. If the task is currently rendering it will
   * not be cancelled until graphics pauses with a timeout. The promise that
   * this object extends will be rejected when cancelled.
   * @param {number} [extraDelay]
   */
  cancel(extraDelay?: number): void;
  /**
   * Whether form fields are rendered separately from the main operatorList.
   * @type {boolean}
   */
  get separateAnnots(): boolean;
  get imageCoordinates(): any;
  /**
   * @type {boolean} Whether this render task draws in a renderer worker.
   */
  get isWorkerRendering(): boolean;
}
/** @type {string} */
export declare const version: string;
export declare function applyOpacity(color: any, opacity: any): any;
/**
 * Find a color that has sufficient contrast against a fixed color.
 * The luminance (in HSL color space) of the base color is adjusted
 * until the contrast ratio between the base color and the fixed color
 * is at least the minimum contrast ratio required by WCAG 2.1.
 * @param {Array<number>} baseColor
 * @param {Array<number>} fixedColor
 * @returns {string}
 */
export declare function findContrastColor(baseColor: Array<number>, fixedColor: Array<number>): string;
export declare function getRGB(color: any): any[];
export declare function getRGBA(color: any): any[] | null;
/**
 * Scale factors for the canvas, necessary with HiDPI displays.
 */
export declare class OutputScale {
  static get pixelRatio(): number;
  static capPixels(maxPixels: any, capAreaFactor: any): any;
  /**
   * @type {number} Horizontal scale.
   */
  sx: number;
  /**
   * @type {number} Vertical scale.
   */
  sy: number;
  /**
   * @type {boolean} Returns `true` when scaling is required, `false` otherwise.
   */
  get scaled(): boolean;
  /**
   * @type {boolean} Returns `true` when scaling is symmetric,
   *   `false` otherwise.
   */
  get symmetric(): boolean;
  /**
   * @returns {boolean} Returns `true` if scaling was limited,
   *   `false` otherwise.
   */
  limitCanvas(width: any, height: any, maxPixels: any, maxDim: any, capAreaFactor?: number): boolean;
}
export declare class PixelsPerInch {
  static CSS: number;
  static PDF: number;
  static PDF_TO_CSS_UNITS: number;
}
declare const RenderingCancelledException_base: any;
export declare class RenderingCancelledException extends RenderingCancelledException_base {
  [x: string]: any;
  constructor(msg: any, extraDelay?: number);
  extraDelay: number;
}
export declare class CSSConstants {
  static get commentForegroundColor(): any;
}
/**
 * This file contains helper functions that:
 *  - Directly, or indirectly, access the DOM.
 *  - Are only invoked from code running in the main-thread.
 */
export declare function fetchData(url: any, type?: string): Promise<any>;
/**
 * Gets the filename from a given URL.
 * @param {string} url
 * @returns {string}
 */
export declare function getFilenameFromUrl(url: string): string;
/**
 * Returns the filename or guessed filename from the url (see issue 3455).
 * @param {string} url - The original PDF location.
 * @param {string} defaultFilename - The value returned if the filename is
 *   unknown, or the protocol is unsupported.
 * @returns {string} Guessed PDF filename.
 */
export declare function getPdfFilenameFromUrl(url: string, defaultFilename?: string): string;
export declare function isDataScheme(url: any): boolean;
export declare function isPdfFile(filename: any): boolean;
/**
 * Event handler to suppress context menu.
 */
export declare function noContextMenu(e: any): void;
export declare class PDFDateString {
  static #regex: any;
  /**
   * Convert a PDF date string to a JavaScript `Date` object.
   *
   * The PDF date string format is described in section 7.9.4 of the official
   * PDF 32000-1:2008 specification. However, in the PDF 1.7 reference (sixth
   * edition) Adobe describes the same format including a trailing apostrophe.
   * This syntax in incorrect, but Adobe Acrobat creates PDF files that contain
   * them. We ignore all apostrophes as they are not necessary for date parsing.
   *
   * Moreover, Adobe Acrobat doesn't handle changing the date to universal time
   * and doesn't use the user's time zone (effectively ignoring the HH' and mm'
   * parts of the date string).
   * @param {string} input
   * @returns {Date|null}
   */
  static toDateObject(input: string): Date | null;
}
export declare function stopEvent(e: any): void;
export declare const SupportedImageMimeTypes: Set<string>;
export declare class GlobalWorkerOptions {
  static #port: null;
  static #rendererPorts: any[];
  static #rendererSrc: string;
  static #src: string;
  /**
   * @param {Array<Worker>} val - Caller-owned workers, one document per worker.
   *   Uses `rendererSrc` when no supplied worker is available.
   */
  static set rendererPorts(val: Array<Worker>);
  /**
   * @type {Array<Worker>}
   */
  static get rendererPorts(): Array<Worker>;
  /**
   * @param {string} val - A string containing the path and
   *   filename of the renderer worker file.
   *
   *   NOTE: The `rendererSrc` option must be set in order to render pages in a
   *         worker thread, unless `rendererPorts` contains an unused worker;
   *         otherwise, rendering falls back to the main-thread.
   */
  static set rendererSrc(val: string);
  /**
   * @type {string}
   */
  static get rendererSrc(): string;
  /**
   * @param {Worker | null} val - Defines global port for worker process.
   *   Overrides the `workerSrc` option.
   */
  static set workerPort(val: Worker | null);
  /**
   * @type {Worker | null}
   */
  static get workerPort(): Worker | null;
  /**
   * @param {string} val - A string containing the path and filename of
   *   the worker file.
   *
   *   NOTE: The `workerSrc` option should always be set, in order to prevent
   *         any issues when using the PDF.js library.
   */
  static set workerSrc(val: string);
  /**
   * @type {string}
   */
  static get workerSrc(): string;
}
export declare function MathClamp(v: any, min: any, max: any): number;
type OnProgressParameters = OnProgressParameters$1;
type PDFDocumentLoadingTask = PDFDocumentLoadingTask$1;
type PDFDocumentProxy = PDFDocumentProxy$1;
type PDFPageProxy = PDFPageProxy$1;
type RenderTask = RenderTask$1;
type PageViewport = PageViewport$1;
export type { DocumentInitParameters, Metadata, OnProgressParameters, OptionalContentConfig, PDFDocumentLoadingTask, PDFDocumentProxy, PDFOperatorList, PDFPageProxy, PageViewport, RenderTask, TextItem, TextStyle };