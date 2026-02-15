'use client';

import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  accept?: string;
}

export default function FileUpload({ onFileSelect, accept = '.txt,.pdf' }: FileUploadProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        if (file.size > 16 * 1024 * 1024) {
          toast.error('File size must be less than 16MB');
          return;
        }
        onFileSelect(file);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: accept === '.txt,.pdf' ? { 'text/plain': ['.txt'], 'application/pdf': ['.pdf'] } : {},
    multiple: false,
  });

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition ${
        isDragActive ? 'border-primary bg-blue-50' : 'border-gray-300 hover:border-primary'
      }`}
    >
      <input {...getInputProps()} />
      {isDragActive ? (
        <p className="text-primary font-semibold">Drop the file here...</p>
      ) : (
        <div>
          <p className="text-gray-700 font-semibold">Drag and drop your resume here</p>
          <p className="text-gray-500 text-sm">or click to select from your computer</p>
          <p className="text-gray-400 text-xs mt-2">Supported formats: TXT, PDF (Max 16MB)</p>
        </div>
      )}
    </div>
  );
}
