interface FileUploadProps {
  files: File[];
  onChange: (files: File[]) => void;
}

export default function FileUpload({ files, onChange }: FileUploadProps) {
  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const selectedFiles = Array.from(event.target.files || []);
    onChange([...files, ...selectedFiles]);
    event.target.value = "";
  }

  function removeFile(index: number) {
    onChange(files.filter((_, i) => i !== index));
  }

  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        Upload export documents (PDF)
      </label>

      <input
        type="file"
        accept="application/pdf,.pdf"
        multiple
        onChange={handleFileChange}
        className="block w-full rounded-lg border border-slate-300 p-3 text-sm"
      />

      {files.length > 0 && (
        <ul className="mt-3 space-y-2">
          {files.map((file, index) => (
            <li
              key={`${file.name}-${index}`}
              className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm"
            >
              <span className="truncate text-slate-700">{file.name}</span>
              <button
                type="button"
                onClick={() => removeFile(index)}
                className="ml-3 text-red-600 hover:text-red-800"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-2 text-xs text-slate-500">
        PDF files only. Maximum 10 MB per file.
      </p>
    </div>
  );
}