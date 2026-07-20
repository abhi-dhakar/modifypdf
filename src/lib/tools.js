import {
  Archive,
  Combine,
  FileImage,
  FileText,
  Lock,
  RotateCw,
  Scissors,
  Stamp,
  Unlock,
} from "lucide-react";

export const TOOLS = [
  { name: "Merge PDF", path: "/merge-pdf", icon: Combine },
  { name: "Add Watermark", path: "/add-watermark", icon: Stamp },
  { name: "Split PDF", path: "/split-pdf", icon: Scissors },
  { name: "Compress PDF", path: "/compress-pdf", icon: Archive },
  { name: "PDF to Word", path: "/pdf-to-word", icon: FileText },
  { name: "Word to PDF", path: "/word-to-pdf", icon: FileText },
  { name: "JPG to PDF", path: "/jpg-to-pdf", icon: FileImage },
  { name: "PDF to JPG", path: "/pdf-to-jpg", icon: FileImage },
  { name: "Rotate PDF", path: "/rotate-pdf", icon: RotateCw },
  { name: "Lock PDF", path: "/lock-pdf", icon: Lock },
  { name: "Unlock PDF", path: "/unlock-pdf", icon: Unlock },
];
