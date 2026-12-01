export type Tool = {
  id: string
  name: string
  category: string
  description: string
  icon: string
}

export const tools: Tool[] = [
  {
    "id": "zip-creator",
    "name": "ZIP Creator",
    "category": "Files",
    "description": "Create a ZIP archive from multiple files.",
    "icon": "archive"
  },
  {
    "id": "zip-extractor",
    "name": "ZIP Extractor",
    "category": "Files",
    "description": "Extract files from a ZIP archive in your browser.",
    "icon": "archive"
  },
  {
    "id": "file-type",
    "name": "File Type Detector",
    "category": "Files",
    "description": "Detect common file signatures and report the browser-provided MIME type.",
    "icon": "file-search"
  },
  {
    "id": "file-size",
    "name": "File Size Converter",
    "category": "Files",
    "description": "Convert bytes, KB, MB and GB.",
    "icon": "hard-drive"
  },
  {
    "id": "file-hash",
    "name": "File Checksum",
    "category": "Files",
    "description": "Generate SHA-256 checksum for a file.",
    "icon": "fingerprint"
  },
  {
    "id": "file-compare",
    "name": "Text File Compare",
    "category": "Files",
    "description": "Compare the text content of two files.",
    "icon": "files"
  },
  {
    "id": "bulk-rename",
    "name": "Bulk File Renamer",
    "category": "Files",
    "description": "Create a ZIP containing renamed copies of multiple selected files.",
    "icon": "files"
  },
  {
    "id": "text-file",
    "name": "Text File Creator",
    "category": "Files",
    "description": "Create and download a plain text file.",
    "icon": "file-plus"
  },
  {
    "id": "json-file",
    "name": "JSON File Creator",
    "category": "Files",
    "description": "Create and download a JSON file.",
    "icon": "file-json"
  },
  {
    "id": "csv-file",
    "name": "CSV File Creator",
    "category": "Files",
    "description": "Create and download a CSV file.",
    "icon": "file-spreadsheet"
  },
  {
    "id": "pdf-compress",
    "name": "Compress PDF",
    "category": "PDF",
    "description": "Re-save PDF documents with object streams to reduce avoidable file overhead where possible.",
    "icon": "file-archive"
  },
  {
    "id": "pdf-repair",
    "name": "Repair PDF",
    "category": "PDF",
    "description": "Rebuild a readable PDF structure by loading and re-saving supported PDF documents.",
    "icon": "wrench"
  },
  {
    "id": "pdf-merge",
    "name": "Merge PDF",
    "category": "PDF",
    "description": "Combine multiple PDF documents into one.",
    "icon": "file-pdf"
  },
  {
    "id": "pdf-split",
    "name": "Split PDF",
    "category": "PDF",
    "description": "Extract selected pages from a PDF.",
    "icon": "scissors"
  },
  {
    "id": "pdf-images",
    "name": "PDF to Images",
    "category": "PDF",
    "description": "Render PDF pages as downloadable images.",
    "icon": "images"
  },
  {
    "id": "images-pdf",
    "name": "Images to PDF",
    "category": "PDF",
    "description": "Combine images into a PDF document.",
    "icon": "file-image"
  },
  {
    "id": "pdf-to-powerpoint",
    "name": "PDF to PowerPoint",
    "category": "PDF",
    "description": "Convert each PDF page into a visual PowerPoint slide. Runs locally in the browser; slide contents are images rather than editable text.",
    "icon": "presentation"
  },
  {
    "id": "powerpoint-to-pdf",
    "name": "PowerPoint to PDF",
    "category": "PDF",
    "description": "Convert a local PPTX presentation into a PDF in your browser. Image-based slides are preserved; complex layouts may be simplified.",
    "icon": "file-pdf"
  },
  {
    "id": "html-to-pdf",
    "name": "HTML to PDF",
    "category": "PDF",
    "description": "Render a local HTML file to PDF in your browser. Scripts and active embedded content are removed; external resources may not render.",
    "icon": "file-code"
  },
  {
    "id": "word-to-pdf",
    "name": "Word to PDF",
    "category": "PDF",
    "description": "Convert DOCX text into a downloadable PDF entirely in your browser. Document files stay on your device.",
    "icon": "file-pdf"
  },
  {
    "id": "pdf-to-word",
    "name": "PDF to Word",
    "category": "PDF",
    "description": "Extract selectable PDF text into an editable Word document, processed locally in your browser.",
    "icon": "file-text"
  },
  {
    "id": "pdf-text",
    "name": "PDF Text Extractor",
    "category": "PDF",
    "description": "Extract selectable text from PDF pages.",
    "icon": "file-text"
  },
  {
    "id": "pdf-watermark",
    "name": "PDF Watermark",
    "category": "PDF",
    "description": "Add a text watermark to every PDF page.",
    "icon": "stamp"
  },
  {
    "id": "add-watermark",
    "name": "Add Watermark",
    "category": "Files",
    "description": "Add a text watermark to PDF or image files. Word documents should be converted to PDF first using the Word to PDF tool.",
    "icon": "stamp"
  },
  {
    "id": "pdf-rotate",
    "name": "Rotate PDF",
    "category": "PDF",
    "description": "Rotate all pages in a PDF document.",
    "icon": "rotate-cw"
  },
  {
    "id": "pdf-info",
    "name": "PDF Information",
    "category": "PDF",
    "description": "Inspect page count and basic PDF metadata.",
    "icon": "info"
  },
  {
    "id": "pdf-page-numbers",
    "name": "PDF Page Numbers",
    "category": "PDF",
    "description": "Add page numbers to PDF pages.",
    "icon": "list-ordered"
  },
  {
    "id": "pdf-inspector",
    "name": "PDF Page Inspector",
    "category": "PDF",
    "description": "Inspect PDF page dimensions and page information.",
    "icon": "info"
  },
  {
    "id": "image-compress",
    "name": "Image Compressor",
    "category": "Images",
    "description": "Compress images in your browser.",
    "icon": "image-down"
  },
  {
    "id": "image-resize",
    "name": "Image Resizer",
    "category": "Images",
    "description": "Resize images to fit maximum width and height without enlarging the source.",
    "icon": "maximize"
  },
  {
    "id": "image-crop",
    "name": "Image Cropper",
    "category": "Images",
    "description": "Crop an image using browser canvas.",
    "icon": "crop"
  },
  {
    "id": "image-convert",
    "name": "Image Format Converter",
    "category": "Images",
    "description": "Convert images between PNG, JPEG and WebP.",
    "icon": "refresh-cw"
  },
  {
    "id": "image-rotate",
    "name": "Image Rotator",
    "category": "Images",
    "description": "Rotate an image by 90 degree increments.",
    "icon": "rotate-cw"
  },
  {
    "id": "image-flip",
    "name": "Image Flip",
    "category": "Images",
    "description": "Flip images horizontally or vertically.",
    "icon": "flip-horizontal"
  },
  {
    "id": "image-grayscale",
    "name": "Grayscale Image",
    "category": "Images",
    "description": "Convert an image to grayscale.",
    "icon": "contrast"
  },
  {
    "id": "image-watermark",
    "name": "Image Watermark",
    "category": "Images",
    "description": "Add a text watermark to an image.",
    "icon": "stamp"
  },
  {
    "id": "image-base64",
    "name": "Image to Base64",
    "category": "Images",
    "description": "Convert an image into a Base64 data URL.",
    "icon": "code"
  },
  {
    "id": "base64-image",
    "name": "Base64 to Image",
    "category": "Images",
    "description": "Preview and download an image from Base64.",
    "icon": "image"
  },
  {
    "id": "image-color",
    "name": "Image Color Picker",
    "category": "Images",
    "description": "Read a pixel color from an uploaded image.",
    "icon": "pipette"
  },
  {
    "id": "image-metadata",
    "name": "Image Metadata",
    "category": "Images",
    "description": "Inspect image dimensions, type and file size.",
    "icon": "scan"
  },
  {
    "id": "favicon",
    "name": "Favicon Generator",
    "category": "Images",
    "description": "Generate a favicon from an uploaded image.",
    "icon": "app-window"
  },
  {
    "id": "image-collage",
    "name": "Image Collage",
    "category": "Images",
    "description": "Create a simple grid collage from images.",
    "icon": "layout-grid"
  },
  {
    "id": "image-pdf",
    "name": "Image to PDF",
    "category": "Images",
    "description": "Create a PDF from one or more images.",
    "icon": "file-pdf"
  },
  {
    "id": "word-counter",
    "name": "Word Counter",
    "category": "Text",
    "description": "Count words, characters, sentences and paragraphs.",
    "icon": "calculator"
  },
  {
    "id": "case-converter",
    "name": "Case Converter",
    "category": "Text",
    "description": "Convert text to uppercase, lowercase and title case.",
    "icon": "case-sensitive"
  },
  {
    "id": "remove-spaces",
    "name": "Remove Extra Spaces",
    "category": "Text",
    "description": "Normalize repeated spaces and line breaks.",
    "icon": "eraser"
  },
  {
    "id": "duplicate-lines",
    "name": "Remove Duplicate Lines",
    "category": "Text",
    "description": "Remove repeated lines from text.",
    "icon": "list-filter"
  },
  {
    "id": "sort-lines",
    "name": "Sort Text Lines",
    "category": "Text",
    "description": "Sort lines alphabetically.",
    "icon": "list-ordered"
  },
  {
    "id": "reverse-text",
    "name": "Reverse Text",
    "category": "Text",
    "description": "Reverse text or the order of words.",
    "icon": "repeat"
  },
  {
    "id": "text-diff",
    "name": "Text Difference",
    "category": "Text",
    "description": "Compare two text blocks line by line.",
    "icon": "git-compare"
  },
  {
    "id": "slug-generator",
    "name": "Slug Generator",
    "category": "Text",
    "description": "Create URL-friendly slugs from text.",
    "icon": "link"
  },
  {
    "id": "lorem",
    "name": "Lorem Ipsum Generator",
    "category": "Text",
    "description": "Generate placeholder text.",
    "icon": "text"
  },
  {
    "id": "markdown-preview",
    "name": "Markdown Preview",
    "category": "Text",
    "description": "Preview basic Markdown content.",
    "icon": "file-code"
  },
  {
    "id": "text-binary",
    "name": "Text to Binary",
    "category": "Text",
    "description": "Convert text into binary representation.",
    "icon": "binary"
  },
  {
    "id": "binary-text",
    "name": "Binary to Text",
    "category": "Text",
    "description": "Decode binary into text.",
    "icon": "binary"
  },
  {
    "id": "text-morse",
    "name": "Text to Morse",
    "category": "Text",
    "description": "Encode text into Morse code.",
    "icon": "radio"
  },
  {
    "id": "morse-text",
    "name": "Morse to Text",
    "category": "Text",
    "description": "Decode Morse code into text.",
    "icon": "radio-tower"
  },
  {
    "id": "json-format",
    "name": "JSON Formatter",
    "category": "Developer",
    "description": "Format and validate JSON.",
    "icon": "braces"
  },
  {
    "id": "json-minify",
    "name": "JSON Minifier",
    "category": "Developer",
    "description": "Minify JSON by removing whitespace.",
    "icon": "braces"
  },
  {
    "id": "json-csv",
    "name": "JSON to CSV",
    "category": "Developer",
    "description": "Convert an array of JSON objects to CSV.",
    "icon": "file-spreadsheet"
  },
  {
    "id": "csv-json",
    "name": "CSV to JSON",
    "category": "Developer",
    "description": "Convert CSV rows into JSON objects.",
    "icon": "file-json"
  }
]
