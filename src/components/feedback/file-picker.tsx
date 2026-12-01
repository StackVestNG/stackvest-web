import { Upload, X } from "lucide-react";
import { useRef, useState, type DragEvent } from "react";
import {
  FILE_TYPES,
  getFilesError,
  MAX_FILES,
  MAX_TOTAL_MB,
} from "./attachment-rules";
import { NOTE, QUESTION } from "./styles";

const BYTES_PER_KB = 1024;
const KB_PER_MB = 1024;

function formatSize(bytes: number): string {
  const kilobytes = Math.max(1, Math.round(bytes / BYTES_PER_KB));
  return kilobytes < KB_PER_MB
    ? `${kilobytes} KB`
    : `${(kilobytes / KB_PER_MB).toFixed(1)} MB`;
}

function isSameFile(first: File, second: File): boolean {
  return (
    first.name === second.name &&
    first.size === second.size &&
    first.lastModified === second.lastModified
  );
}

interface FileListProps {
  readonly files: readonly File[];
  readonly onRemove: (file: File) => void;
}

function FileList({ files, onRemove }: FileListProps) {
  return (
    <ul aria-label="Added files" className="mt-4 space-y-2">
      {files.map((file) => (
        <li
          key={`${file.name}-${file.size}-${file.lastModified}`}
          className="flex items-center gap-3 rounded-xl bg-brand-mist py-1 pl-4 pr-1"
        >
          <span className="min-w-0 flex-1 truncate">{file.name}</span>
          <span className="shrink-0 text-sm text-brand-dark/75">
            {formatSize(file.size)}
          </span>
          <button
            type="button"
            aria-label={`Remove ${file.name}`}
            onClick={() => onRemove(file)}
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-brand-pale focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-dark"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </li>
      ))}
    </ul>
  );
}

interface FilePickerProps {
  readonly files: readonly File[];
  readonly onChange: (files: readonly File[]) => void;
}

/** Lets visitors choose files or drop them in. */
export function FilePicker({ files, onChange }: FilePickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  /** Adds all of the new files, or none of them if there's a problem. */
  const addFiles = (added: readonly File[]) => {
    const newFiles = added.filter(
      (file) => !files.some((current) => isSameFile(current, file)),
    );
    const nextFiles = [...files, ...newFiles];
    const nextError = getFilesError(nextFiles);

    setError(nextError);
    if (!nextError) onChange(nextFiles);
  };

  const removeFile = (removed: File) => {
    setError(null);
    onChange(files.filter((file) => file !== removed));
    // The remove button is about to disappear, so move the focus.
    inputRef.current?.focus();
  };

  const handleDrop = (event: DragEvent<HTMLElement>) => {
    event.preventDefault();
    setIsDragging(false);
    addFiles(Array.from(event.dataTransfer.files));
  };

  return (
    <div>
      <h2 id="report-files-title" className={QUESTION}>
        Add files <span className={NOTE}>(optional)</span>
      </h2>
      <label
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative mt-4 flex flex-col items-center rounded-2xl border-2 border-dashed border-brand-dark/50 px-4 py-10 text-center transition-colors hover:bg-brand-mist has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-dark ${isDragging ? "bg-brand-mist" : ""}`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={FILE_TYPES.join(",")}
          aria-labelledby="report-files-title"
          aria-describedby="report-files-rules"
          onChange={({ target }) => {
            addFiles(Array.from(target.files ?? []));
            // Lets visitors choose the same file again after removing it.
            target.value = "";
          }}
          className="absolute inset-0 size-full cursor-pointer opacity-0"
        />
        <Upload aria-hidden="true" className="size-7" strokeWidth={1.75} />
        <span className="mt-4">
          Drop files here or{" "}
          <span className="font-medium underline decoration-brand decoration-2 underline-offset-4">
            choose files
          </span>
        </span>
        <span
          id="report-files-rules"
          className="mt-2 text-sm text-brand-dark/75"
        >
          PNG, JPG or PDF. Up to {MAX_FILES} files, {MAX_TOTAL_MB}&nbsp;MB in total.
        </span>
      </label>
      <p role="alert" className="text-[#a30d11] not-empty:mt-3">
        {error}
      </p>
      {files.length > 0 && <FileList files={files} onRemove={removeFile} />}
    </div>
  );
}
