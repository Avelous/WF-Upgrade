import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Checkbox } from "./ui/checkbox";
import { Badge } from "./ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Plus,
  Download,
  Search,
  Grid3x3,
  List,
  MoreVertical,
  Trash2,
  Copy,
  Edit,
  FileText,
  Archive,
} from "lucide-react";
import { AddEditProductModal } from "./AddEditProductModal";
import { SetFilesManagerModal } from "./SetFilesManagerModal";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./ui/pagination";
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
  thumbnail: string;
  name: string;
  version: string;
  price: number;
  originalPrice?: number;
  activeLicenses: number;
  status: "active" | "draft" | "archived";
}

const mockProducts: Product[] = [
  {
    id: "1",
    thumbnail: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=100&h=100&fit=crop",
    name: "Fusion Panther",
    version: "v2.1",
    price: 299,
    originalPrice: 499,
    activeLicenses: 342,
    status: "active",
  },
  {
    id: "2",
    thumbnail: "https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=100&h=100&fit=crop",
    name: "Alpha Wolf",
    version: "v1.5",
    price: 399,
    originalPrice: 599,
    activeLicenses: 287,
    status: "active",
  },
  {
    id: "3",
    thumbnail: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=100&h=100&fit=crop",
    name: "Quantum Eagle",
    version: "v3.0",
    price: 499,
    activeLicenses: 198,
    status: "active",
  },
  {
    id: "4",
    thumbnail: "https://images.unsplash.com/photo-1640622308333-59a0f4a9c48e?w=100&h=100&fit=crop",
    name: "Nova Tiger",
    version: "v1.0",
    price: 199,
    activeLicenses: 124,
    status: "draft",
  },
];

export function ProductsManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [isAddEditModalOpen, setIsAddEditModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isSetFilesModalOpen, setIsSetFilesModalOpen] = useState(false);
  const [setFilesProduct, setSetFilesProduct] = useState<Product | null>(null);
  const [deleteProduct, setDeleteProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>(mockProducts);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || product.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const toggleProductSelection = (productId: string) => {
    setSelectedProducts((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const toggleAllProducts = () => {
    if (selectedProducts.length === filteredProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(filteredProducts.map((p) => p.id));
    }
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setIsAddEditModalOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setIsAddEditModalOpen(true);
  };

  const handleDuplicateProduct = (product: Product) => {
    toast.success(`Duplicating ${product.name}...`);
  };

  const handleManageSetFiles = (product: Product) => {
    setSetFilesProduct(product);
    setIsSetFilesModalOpen(true);
  };

  const handleDeleteProduct = (product: Product) => {
    setDeleteProduct(product);
  };

  const confirmDelete = () => {
    if (deleteProduct) {
      setProducts((prev) => prev.filter((p) => p.id !== deleteProduct.id));
      toast.success(`${deleteProduct.name} has been deleted`);
      setDeleteProduct(null);
    }
  };

  const handleBulkDelete = () => {
    setProducts((prev) => prev.filter((p) => !selectedProducts.includes(p.id)));
    toast.success(`${selectedProducts.length} products deleted`);
    setSelectedProducts([]);
  };

  const handleBulkArchive = () => {
    setProducts((prev) =>
      prev.map((p) =>
        selectedProducts.includes(p.id) ? { ...p, status: "archived" as const } : p
      )
    );
    toast.success(`${selectedProducts.length} products archived`);
    setSelectedProducts([]);
  };

  const handleExportList = () => {
    toast.success("Exporting products list...");
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "active":
        return "bg-[#10b981]/10 text-[#10b981]";
      case "draft":
        return "bg-[#f59e0b]/10 text-[#f59e0b]";
      case "archived":
        return "bg-gray-300 text-gray-600";
      default:
        return "";
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          <span>Dashboard</span>
          <span>/</span>
          <span className="text-[#0E274D]">Products</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h1 className="text-[#0E274D]">Products Management</h1>
          <div className="flex gap-3">
            <Button
              onClick={handleAddProduct}
              className="bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add New Product
            </Button>
            <Button
              onClick={handleExportList}
              variant="outline"
              className="text-[#0E274D]"
            >
              <Download className="w-4 h-4 mr-2" />
              Export List
            </Button>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="search"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-[#EDF4F3]"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full md:w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full md:w-40">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="price">Price</SelectItem>
              <SelectItem value="name">Name</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex gap-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("grid")}
              className={viewMode === "grid" ? "bg-[#3b82f6]" : ""}
            >
              <Grid3x3 className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("list")}
              className={viewMode === "list" ? "bg-[#3b82f6]" : ""}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Bulk Actions Bar */}
      {selectedProducts.length > 0 && (
        <div className="bg-[#3b82f6] text-white rounded-xl p-4 mb-6 flex items-center justify-between">
          <span>{selectedProducts.length} items selected</span>
          <div className="flex gap-2">
            <Button
              onClick={handleBulkDelete}
              variant="secondary"
              size="sm"
              className="bg-white/20 hover:bg-white/30 text-white"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
            <Button
              onClick={handleBulkArchive}
              variant="secondary"
              size="sm"
              className="bg-white/20 hover:bg-white/30 text-white"
            >
              <Archive className="w-4 h-4 mr-2" />
              Archive
            </Button>
            <Button
              onClick={handleExportList}
              variant="secondary"
              size="sm"
              className="bg-white/20 hover:bg-white/30 text-white"
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      )}

      {/* Products Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={
                      filteredProducts.length > 0 &&
                      selectedProducts.length === filteredProducts.length
                    }
                    onCheckedChange={toggleAllProducts}
                  />
                </TableHead>
                <TableHead className="w-16">Image</TableHead>
                <TableHead>Name / Version</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Active Licenses</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-12">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <Checkbox
                      checked={selectedProducts.includes(product.id)}
                      onCheckedChange={() => toggleProductSelection(product.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <img
                      src={product.thumbnail}
                      alt={product.name}
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-[#0E274D]">{product.name}</p>
                      <p className="text-sm text-gray-500">{product.version}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-[#0E274D]">${product.price}</p>
                      {product.originalPrice && (
                        <p className="text-sm text-gray-400 line-through">
                          ${product.originalPrice}
                        </p>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{product.activeLicenses}</TableCell>
                  <TableCell>
                    <Badge className={getStatusBadgeClass(product.status)}>
                      {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEditProduct(product)}>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDuplicateProduct(product)}>
                          <Copy className="w-4 h-4 mr-2" />
                          Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleManageSetFiles(product)}>
                          <FileText className="w-4 h-4 mr-2" />
                          Manage Set Files
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleDeleteProduct(product)}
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

        {/* Pagination */}
        <div className="p-4 border-t border-gray-200">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" isActive>
                  1
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">2</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">3</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>

      {/* Add/Edit Product Modal */}
      <AddEditProductModal
        isOpen={isAddEditModalOpen}
        onClose={() => setIsAddEditModalOpen(false)}
        product={editingProduct}
      />

      {/* Set Files Manager Modal */}
      <SetFilesManagerModal
        isOpen={isSetFilesModalOpen}
        onClose={() => setIsSetFilesModalOpen(false)}
        product={setFilesProduct}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteProduct} onOpenChange={() => setDeleteProduct(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete "{deleteProduct?.name}". This action cannot be
              undone.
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
    </div>
  );
}
