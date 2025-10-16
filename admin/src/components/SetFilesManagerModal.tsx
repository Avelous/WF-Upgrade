import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Upload,
  MoreVertical,
  Download,
  Edit,
  Trash2,
  CheckCircle2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";

interface Product {
  id: string;
  name: string;
}

interface SetFile {
  id: string;
  fileName: string;
  displayName: string;
  description: string;
  isDefault: boolean;
  uploadDate: string;
  downloads: number;
}

interface SetFilesManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
}

const mockSetFiles: SetFile[] = [
  {
    id: "1",
    fileName: "fusion-panther-conservative.set",
    displayName: "Conservative Strategy",
    description: "Lower risk, steady returns",
    isDefault: true,
    uploadDate: "Oct 10, 2025",
    downloads: 342,
  },
  {
    id: "2",
    fileName: "fusion-panther-aggressive.set",
    displayName: "Aggressive Strategy",
    description: "Higher risk, maximum returns",
    isDefault: false,
    uploadDate: "Oct 10, 2025",
    downloads: 287,
  },
  {
    id: "3",
    fileName: "fusion-panther-balanced.set",
    displayName: "Balanced Strategy",
    description: "Moderate risk and returns",
    isDefault: false,
    uploadDate: "Oct 12, 2025",
    downloads: 198,
  },
];

export function SetFilesManagerModal({
  isOpen,
  onClose,
  product,
}: SetFilesManagerModalProps) {
  const [setFiles, setSetFiles] = useState<SetFile[]>(mockSetFiles);
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [isAddFileOpen, setIsAddFileOpen] = useState(false);
  const [editingFile, setEditingFile] = useState<SetFile | null>(null);
  const [deleteFile, setDeleteFile] = useState<SetFile | null>(null);

  // Form state for adding/editing files
  const [fileForm, setFileForm] = useState({
    fileName: "",
    displayName: "",
    description: "",
    isDefault: false,
  });

  const toggleFileSelection = (fileId: string) => {
    setSelectedFiles((prev) =>
      prev.includes(fileId) ? prev.filter((id) => id !== fileId) : [...prev, fileId]
    );
  };

  const toggleAllFiles = () => {
    if (selectedFiles.length === setFiles.length) {
      setSelectedFiles([]);
    } else {
      setSelectedFiles(setFiles.map((f) => f.id));
    }
  };

  const handleSetAsDefault = (file: SetFile) => {
    setSetFiles((prev) =>
      prev.map((f) => ({
        ...f,
        isDefault: f.id === file.id,
      }))
    );
    toast.success(`${file.displayName} set as default`);
  };

  const handleEditFile = (file: SetFile) => {
    setEditingFile(file);
    setFileForm({
      fileName: file.fileName,
      displayName: file.displayName,
      description: file.description,
      isDefault: file.isDefault,
    });
    setIsAddFileOpen(true);
  };

  const handleDownloadFile = (file: SetFile) => {
    toast.success(`Downloading ${file.fileName}...`);
  };

  const handleDeleteFile = (file: SetFile) => {
    setDeleteFile(file);
  };

  const confirmDelete = () => {
    if (deleteFile) {
      setSetFiles((prev) => prev.filter((f) => f.id !== deleteFile.id));
      toast.success(`${deleteFile.fileName} has been deleted`);
      setDeleteFile(null);
    }
  };

  const handleBulkDelete = () => {
    setSetFiles((prev) => prev.filter((f) => !selectedFiles.includes(f.id)));
    toast.success(`${selectedFiles.length} files deleted`);
    setSelectedFiles([]);
  };

  const handleSaveFile = () => {
    if (editingFile) {
      setSetFiles((prev) =>
        prev.map((f) =>
          f.id === editingFile.id
            ? {
                ...f,
                displayName: fileForm.displayName,
                description: fileForm.description,
                isDefault: fileForm.isDefault,
              }
            : { ...f, isDefault: fileForm.isDefault ? false : f.isDefault }
        )
      );
      toast.success("File updated successfully");
    } else {
      const newFile: SetFile = {
        id: Date.now().toString(),
        fileName: fileForm.fileName,
        displayName: fileForm.displayName,
        description: fileForm.description,
        isDefault: fileForm.isDefault,
        uploadDate: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        downloads: 0,
      };
      setSetFiles((prev) => [...prev, newFile]);
      toast.success("File uploaded successfully");
    }
    setIsAddFileOpen(false);
    setEditingFile(null);
    setFileForm({
      fileName: "",
      displayName: "",
      description: "",
      isDefault: false,
    });
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-5xl h-[80vh] flex flex-col">
          <DialogHeader>
            <DialogTitle>
              Manage Set Files - {product?.name || "Product"}
            </DialogTitle>
          </DialogHeader>

          <div className="flex-1 flex flex-col gap-4 overflow-hidden">
            {/* Upload Area */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#3b82f6] transition-colors cursor-pointer">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600">
                Drag & drop .set files here or click to upload
              </p>
              <Button
                onClick={() => {
                  setEditingFile(null);
                  setFileForm({
                    fileName: "",
                    displayName: "",
                    description: "",
                    isDefault: false,
                  });
                  setIsAddFileOpen(true);
                }}
                variant="outline"
                size="sm"
                className="mt-3"
              >
                Or Add File Details Manually
              </Button>
            </div>

            {/* Bulk Actions */}
            {selectedFiles.length > 0 && (
              <div className="bg-[#3b82f6] text-white rounded-lg p-3 flex items-center justify-between">
                <span className="text-sm">
                  {selectedFiles.length} file(s) selected
                </span>
                <Button
                  onClick={handleBulkDelete}
                  variant="secondary"
                  size="sm"
                  className="bg-white/20 hover:bg-white/30 text-white"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Selected
                </Button>
              </div>
            )}

            {/* Files Table */}
            <div className="flex-1 border border-gray-200 rounded-lg overflow-hidden">
              <div className="overflow-auto h-full">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">
                        <Checkbox
                          checked={
                            setFiles.length > 0 &&
                            selectedFiles.length === setFiles.length
                          }
                          onCheckedChange={toggleAllFiles}
                        />
                      </TableHead>
                      <TableHead>File Name</TableHead>
                      <TableHead>Display Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Default</TableHead>
                      <TableHead>Upload Date</TableHead>
                      <TableHead className="text-right">Downloads</TableHead>
                      <TableHead className="w-12">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {setFiles.map((file) => (
                      <TableRow key={file.id}>
                        <TableCell>
                          <Checkbox
                            checked={selectedFiles.includes(file.id)}
                            onCheckedChange={() => toggleFileSelection(file.id)}
                          />
                        </TableCell>
                        <TableCell className="text-sm">
                          {file.fileName}
                        </TableCell>
                        <TableCell className="text-sm">
                          {file.displayName}
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">
                          {file.description}
                        </TableCell>
                        <TableCell>
                          {file.isDefault && (
                            <Badge className="bg-[#10b981]/10 text-[#10b981]">
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              Default
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">
                          {file.uploadDate}
                        </TableCell>
                        <TableCell className="text-right text-sm">
                          {file.downloads}
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              {!file.isDefault && (
                                <DropdownMenuItem
                                  onClick={() => handleSetAsDefault(file)}
                                >
                                  <CheckCircle2 className="w-4 h-4 mr-2" />
                                  Set as Default
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem onClick={() => handleEditFile(file)}>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit Info
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleDownloadFile(file)}
                              >
                                <Download className="w-4 h-4 mr-2" />
                                Download
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleDeleteFile(file)}
                                className="text-[#ef4444]"
                              >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add/Edit File Dialog */}
      <Dialog open={isAddFileOpen} onOpenChange={setIsAddFileOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingFile ? "Edit File Info" : "Add Set File"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {!editingFile && (
              <div className="space-y-2">
                <Label>Upload File</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-[#3b82f6] transition-colors cursor-pointer">
                  <Upload className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                  <p className="text-sm text-gray-600">
                    Click to upload .set file
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="displayName">Display Name</Label>
              <Input
                id="displayName"
                value={fileForm.displayName}
                onChange={(e) =>
                  setFileForm((prev) => ({ ...prev, displayName: e.target.value }))
                }
                placeholder="e.g., Conservative Strategy"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={fileForm.description}
                onChange={(e) =>
                  setFileForm((prev) => ({ ...prev, description: e.target.value }))
                }
                placeholder="Brief description of this set file..."
                className="min-h-[80px]"
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="isDefault"
                checked={fileForm.isDefault}
                onCheckedChange={(checked) =>
                  setFileForm((prev) => ({ ...prev, isDefault: !!checked }))
                }
              />
              <Label htmlFor="isDefault">Set as default</Label>
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-4">
            <Button
              variant="outline"
              onClick={() => setIsAddFileOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveFile}
              className="bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white"
            >
              {editingFile ? "Update" : "Upload"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteFile} onOpenChange={() => setDeleteFile(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete "{deleteFile?.fileName}". This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-[#ef4444] hover:bg-[#ef4444]/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
