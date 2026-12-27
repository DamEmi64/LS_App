import { clsx, type ClassValue } from "clsx";
import { useTranslation } from "react-i18next";
import { twMerge } from "tailwind-merge";
import { getConfiguration, type ConfigKey } from '@/app/configurationData';
import { getDictionaries } from '@/app/dictionaryData';
import { saveAs } from 'file-saver';
import { raw } from "@/shared";
import { appStorage } from '@/shared/storage/appStorage';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { FileViewer } from '@capacitor/file-viewer';
import { isNativeApp } from '@/shared/platform';
import { ExecuteWithLoading } from "@/shared/components/taskExecuter";

export { ExecuteWithLoading } from '@/shared/components/taskExecuter';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function convertToDateStr(date: string): string {
    if (date == null) {
        return '';
    }

    return typeof date === 'string' ? new Date(date).toLocaleString() : date;
};

export const download = async (id: string, title: string, viewHtml?: (html: string) => void) => {
    return ExecuteWithLoading(async () => {
    try {
        const response = await raw(api => api.homeApi.getMedia, { id });
        const filename = `${title}${response.data.extension}`.replace(/[\\/:*?"<>|]/g, '_');
        const extension = (response.data.extension ?? '').replace(/^\./, '').toLowerCase();

        if (!isNativeApp && (extension === 'html' || extension === 'htm') && viewHtml) {
            const bytes = Uint8Array.from(atob(response.data.content ?? ''), character => character.charCodeAt(0));
            viewHtml(new TextDecoder().decode(bytes));
            return;
        }

        if (isNativeApp) {
            await saveNativeFile(filename, response.data.content);
            return;
        }

        const mime = getMimeFromExtension(response.data.extension);
        const byteCharacters = atob(response.data.content);
        const byteNumbers = new Array(byteCharacters.length);

        for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }

        saveAs(new Blob([new Uint8Array(byteNumbers)], { type: mime }), filename);
    } catch (error) {
        console.error('Download failed:', error);
    }
    });
}


export async function saveNativeFile(
    filename: string,
    base64Content: string
) {
    const safeFilename = filename.replace(/[\\/:*?"<>|]/g, "_");

    await Filesystem.writeFile({
        path: safeFilename,
        data: base64Content,
        directory: Directory.Documents,
    });

    const { uri } = await Filesystem.getUri({
        path: safeFilename,
        directory: Directory.Documents,
    });

    await FileViewer.openDocumentFromLocalPath({
        path: uri,
    });
}


export const getMimeFromExtension = (extension) => {
    switch (extension.toLowerCase()) {
        case "docx":
            return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

        case "xlsx":
            return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

        case "bmp":
            return "image/bmp";

        case "gif":
            return "image/gif";

        case "jpg":
        case "jpeg":
            return "image/jpeg";

        case "png":
            return "image/png";

        case "pdf":
            return "application/pdf";

        case "html":
            return "text/html";

        case "txt":
            return "text/plain";

        default:
            return "application/octet-stream";
    }
};

export const get = (key: ConfigKey): string | undefined => {
    return (
        appStorage.get(key) ??
        getConfiguration()[key] ??
        undefined
    );
};

export function useDictionaryTranslation() {
    const { t } = useTranslation('dictionaries');

    return (dictionary: string, value: number | string) => {
        const dictKey = dictionary.replace(/\s+/g, '_');

        return {
            key: value,
            title: t(`${dictKey}.${value}.title`),
            description: t(`${dictKey}.${value}.description`)
        };
    };
}

export function getDictionary(dictionaryName: string): DictionaryItem[] {
    const dictKey = dictionaryName.replace(/\s+/g, '_');

    const dict = getDictionaries()[dictKey] as Record<string, any> | undefined;

    if (!dict) return [];

    return Object.entries(dict).map(([key, value]: [string, any]) => ({
        key,
        title: value.Title,
        description: value.Description
    }));
}

export function sum(items, prop){
    return items.reduce( function(a, b){
        return a + b[prop];
    }, 0);
};

export function uint8ArrayToBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
    binary += String.fromCharCode(...chunk);
  } return btoa(binary);
}

export interface DictionaryItem {
    key: string;
    title: string;
    description?: string;
}
