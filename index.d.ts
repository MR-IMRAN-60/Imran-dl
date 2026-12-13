export type Format = "hd" | "low" | "mp3";
export interface DownloadData { title?: string; url?: string; thumbnail?: string; author?: string; duration?: number|string; source?: string; qualities?: any; images?: string[]; note?: string; }
export interface DownloadResult { success: boolean; author: string; platform?: string; format?: string; data?: DownloadData; error?: string; file?: string; size?: number; }
export declare function alldl(url: string, format?: Format | { format?: Format }): Promise<DownloadResult>;
export declare function info(url: string): Promise<DownloadResult>;
export declare function health(): Promise<any>;
export declare function platforms(): Promise<string[]>;
export declare function download(url: string, dir?: string, opts?: { format?: Format; onProgress?: (p:any)=>void }): Promise<DownloadResult>;
export declare function batch(urls: string[], format?: Format): Promise<DownloadResult[]>;
export declare function detectPlatform(url: string): string;
export declare function isSupported(url: string): boolean;
export declare function setApiBase(url: string): string;
export declare function getApiBase(): string;
export declare const tiktok: typeof alldl; export declare const insta: typeof alldl; export declare const instagram: typeof alldl;
export declare const fb: typeof alldl; export declare const facebook: typeof alldl; export declare const youtube: typeof alldl;
export declare const pinterest: typeof alldl; export declare const capcut: typeof alldl; export declare const gdrive: typeof alldl;
export declare const author: string; export declare const version: string;
