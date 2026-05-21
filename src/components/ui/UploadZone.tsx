import { UploadCloud } from "lucide-react";

interface UploadZoneProps {
  title: string;
  description: string;
  accept?: string;
  onFile?: (file: File) => void;
}

export function UploadZone({ title, description, accept, onFile }: UploadZoneProps) {
  return (
    <label className="group flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/16 bg-white/[0.035] px-5 py-8 text-center transition hover:border-cyanx/45 hover:bg-cyanx/[0.05]">
      <UploadCloud className="mb-3 h-7 w-7 text-cyanx/80" />
      <span className="text-sm font-semibold text-white">{title}</span>
      <span className="mt-1 max-w-md text-xs leading-5 text-white/48">{description}</span>
      <input
        type="file"
        accept={accept}
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file && onFile) onFile(file);
          event.currentTarget.value = "";
        }}
      />
    </label>
  );
}
