import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Switch } from "./ui/switch";
import { ScrollArea } from "./ui/scroll-area";
import { X, Upload, Plus, Trash2, GripVertical, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "./ui/badge";

interface Product {
  id: string;
  name: string;
  version: string;
  price: number;
  originalPrice?: number;
  status: "active" | "draft" | "archived";
}

interface AddEditProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
}

export function AddEditProductModal({
  isOpen,
  onClose,
  product,
}: AddEditProductModalProps) {
  const [activeTab, setActiveTab] = useState("basic");
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    internalName: "",
    displayName: "",
    slug: "",
    version: "",
    currentPrice: "",
    originalPrice: "",
    tagline: "",
    status: "draft",
    heroImage: null as File | null,
    galleryImages: [] as File[],
    description: "",
    features: [""],
    whatsIncluded: "",
    eaFile: null as File | null,
    defaultSetFile: null as File | null,
    videos: [{ url: "", title: "" }],
    docs: [] as File[],
    links: [{ text: "", url: "" }],
    maxAccounts: "2",
    licenseDuration: "1",
    licenseDurationUnit: "years",
    autoRenewal: false,
    metaTitle: "",
    metaDescription: "",
    ogImage: null as File | null,
    tags: [] as string[],
  });

  const [tagInput, setTagInput] = useState("");

  useEffect(() => {
    if (product) {
      setFormData((prev) => ({
        ...prev,
        internalName: product.name,
        displayName: product.name,
        version: product.version,
        currentPrice: product.price.toString(),
        originalPrice: product.originalPrice?.toString() || "",
        status: product.status,
      }));
    } else {
      // Reset form for new product
      setFormData({
        internalName: "",
        displayName: "",
        slug: "",
        version: "",
        currentPrice: "",
        originalPrice: "",
        tagline: "",
        status: "draft",
        heroImage: null,
        galleryImages: [],
        description: "",
        features: [""],
        whatsIncluded: "",
        eaFile: null,
        defaultSetFile: null,
        videos: [{ url: "", title: "" }],
        docs: [],
        links: [{ text: "", url: "" }],
        maxAccounts: "2",
        licenseDuration: "1",
        licenseDurationUnit: "years",
        autoRenewal: false,
        metaTitle: "",
        metaDescription: "",
        ogImage: null,
        tags: [],
      });
    }
  }, [product, isOpen]);

  // Auto-generate slug from display name
  useEffect(() => {
    if (formData.displayName && !product) {
      const slug = formData.displayName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      setFormData((prev) => ({ ...prev, slug }));
    }
  }, [formData.displayName, product]);

  // Auto-save simulation
  useEffect(() => {
    if (isOpen) {
      const interval = setInterval(() => {
        setLastSaved(new Date());
      }, 30000);
      return () => clearInterval(interval);
    }
  }, [isOpen]);

  const handleSaveAsDraft = () => {
    setIsSaving(true);
    setTimeout(() => {
      toast.success("Product saved as draft");
      setIsSaving(false);
      onClose();
    }, 1000);
  };

  const handlePublish = () => {
    setIsSaving(true);
    setTimeout(() => {
      toast.success(product ? "Product updated successfully" : "Product published successfully");
      setIsSaving(false);
      onClose();
    }, 1000);
  };

  const addFeature = () => {
    setFormData((prev) => ({ ...prev, features: [...prev.features, ""] }));
  };

  const removeFeature = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index),
    }));
  };

  const updateFeature = (index: number, value: string) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.map((f, i) => (i === index ? value : f)),
    }));
  };

  const addVideo = () => {
    setFormData((prev) => ({
      ...prev,
      videos: [...prev.videos, { url: "", title: "" }],
    }));
  };

  const removeVideo = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      videos: prev.videos.filter((_, i) => i !== index),
    }));
  };

  const addLink = () => {
    setFormData((prev) => ({
      ...prev,
      links: [...prev.links, { text: "", url: "" }],
    }));
  };

  const removeLink = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      links: prev.links.filter((_, i) => i !== index),
    }));
  };

  const addTag = () => {
    if (tagInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()],
      }));
      setTagInput("");
    }
  };

  const removeTag = (tag: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tag),
    }));
  };

  const savings =
    formData.originalPrice && formData.currentPrice
      ? parseFloat(formData.originalPrice) - parseFloat(formData.currentPrice)
      : 0;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl h-[90vh] p-0">
        <DialogHeader className="p-6 pb-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <DialogTitle>
              {product ? "Edit Product" : "Add New Product"}
            </DialogTitle>
            {lastSaved && (
              <span className="text-sm text-gray-500">
                Last saved: {lastSaved.toLocaleTimeString()}
              </span>
            )}
          </div>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
          <TabsList className="px-6 justify-start border-b border-gray-200 rounded-none">
            <TabsTrigger value="basic">Basic Info</TabsTrigger>
            <TabsTrigger value="content">Content & Media</TabsTrigger>
            <TabsTrigger value="files">Bot Files</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
            <TabsTrigger value="license">License</TabsTrigger>
            <TabsTrigger value="seo">SEO & Meta</TabsTrigger>
          </TabsList>

          <ScrollArea className="flex-1 px-6">
            {/* TAB 1: Basic Information */}
            <TabsContent value="basic" className="space-y-6 py-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="internalName">Product Name (Internal)</Label>
                  <Input
                    id="internalName"
                    value={formData.internalName}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, internalName: e.target.value }))
                    }
                    placeholder="Internal name for admin use"
                  />
                  <p className="text-xs text-gray-500">Internal name for admin use</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="displayName">Display Name (Public)</Label>
                  <Input
                    id="displayName"
                    value={formData.displayName}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, displayName: e.target.value }))
                    }
                    placeholder="Name shown to customers"
                  />
                  <p className="text-xs text-gray-500">Name shown to customers</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="slug">Product Slug</Label>
                  <Input
                    id="slug"
                    value={formData.slug}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, slug: e.target.value }))
                    }
                    placeholder="product-slug"
                  />
                  <p className="text-xs text-gray-500">
                    Preview: wealthflow.pro/products/{formData.slug || "slug"}
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="version">Version Number</Label>
                  <Input
                    id="version"
                    value={formData.version}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, version: e.target.value }))
                    }
                    placeholder="v2.1"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="currentPrice">Current Price ($)</Label>
                  <Input
                    id="currentPrice"
                    type="number"
                    value={formData.currentPrice}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, currentPrice: e.target.value }))
                    }
                    placeholder="299"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="originalPrice">Original Price ($)</Label>
                  <Input
                    id="originalPrice"
                    type="number"
                    value={formData.originalPrice}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, originalPrice: e.target.value }))
                    }
                    placeholder="499"
                  />
                  {savings > 0 && (
                    <p className="text-xs text-[#10b981]">Savings: ${savings.toFixed(2)}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tagline">Short Tagline</Label>
                <Input
                  id="tagline"
                  value={formData.tagline}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, tagline: e.target.value }))
                  }
                  placeholder="Brief description of the product"
                  maxLength={100}
                />
                <p className="text-xs text-gray-500 text-right">
                  {formData.tagline.length}/100
                </p>
              </div>

              <div className="space-y-2">
                <Label>Status</Label>
                <RadioGroup
                  value={formData.status}
                  onValueChange={(value) =>
                    setFormData((prev) => ({ ...prev, status: value }))
                  }
                  className="flex gap-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="active" id="active" />
                    <Label htmlFor="active">Active</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="draft" id="draft" />
                    <Label htmlFor="draft">Draft</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="archived" id="archived" />
                    <Label htmlFor="archived">Archived</Label>
                  </div>
                </RadioGroup>
              </div>
            </TabsContent>

            {/* TAB 2: Content & Media */}
            <TabsContent value="content" className="space-y-6 py-6">
              <div className="space-y-2">
                <Label>Hero Image</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#3b82f6] transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    Drag & drop or click to upload
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Recommended: 1200x800px
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Gallery Images</Label>
                <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                      key={i}
                      className="aspect-video border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center hover:border-[#3b82f6] transition-colors cursor-pointer"
                    >
                      <ImageIcon className="w-8 h-8 text-gray-400" />
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500">
                  Drag images to reorder, click to upload
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Full Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, description: e.target.value }))
                  }
                  placeholder="Detailed product description..."
                  className="min-h-[200px]"
                />
              </div>

              <div className="space-y-2">
                <Label>Key Features</Label>
                {formData.features.map((feature, index) => (
                  <div key={index} className="flex gap-2">
                    <GripVertical className="w-5 h-5 text-gray-400 mt-2" />
                    <Input
                      value={feature}
                      onChange={(e) => updateFeature(index, e.target.value)}
                      placeholder="Feature description"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFeature(index)}
                      className="text-[#ef4444]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={addFeature}
                  className="w-full"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Feature
                </Button>
              </div>

              <div className="space-y-2">
                <Label htmlFor="whatsIncluded">What's Included</Label>
                <Textarea
                  id="whatsIncluded"
                  value={formData.whatsIncluded}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, whatsIncluded: e.target.value }))
                  }
                  placeholder="What customers get with this product..."
                  className="min-h-[120px]"
                />
              </div>
            </TabsContent>

            {/* TAB 3: Bot Files */}
            <TabsContent value="files" className="space-y-6 py-6">
              <div className="space-y-2">
                <Label>EA File</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#3b82f6] transition-colors cursor-pointer">
                  <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    Upload .ex4, .ex5, .mq4, or .mq5 file
                  </p>
                  <p className="text-xs text-gray-400 mt-1">Max file size: 10MB</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Default Set File</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#3b82f6] transition-colors cursor-pointer">
                  <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Upload .set or .txt file</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Additional Set Files</Label>
                  <Button type="button" variant="outline" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Set File
                  </Button>
                </div>
                <div className="border border-gray-200 rounded-lg p-4 text-center text-sm text-gray-500">
                  No additional set files added yet
                </div>
              </div>
            </TabsContent>

            {/* TAB 4: Resources & Links */}
            <TabsContent value="resources" className="space-y-6 py-6">
              <div className="space-y-2">
                <Label>Video Tutorials</Label>
                {formData.videos.map((video, index) => (
                  <div key={index} className="space-y-2 p-4 border border-gray-200 rounded-lg">
                    <div className="flex gap-2">
                      <Input
                        value={video.title}
                        onChange={(e) => {
                          const newVideos = [...formData.videos];
                          newVideos[index].title = e.target.value;
                          setFormData((prev) => ({ ...prev, videos: newVideos }));
                        }}
                        placeholder="Video title"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeVideo(index)}
                        className="text-[#ef4444]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <Input
                      value={video.url}
                      onChange={(e) => {
                        const newVideos = [...formData.videos];
                        newVideos[index].url = e.target.value;
                        setFormData((prev) => ({ ...prev, videos: newVideos }));
                      }}
                      placeholder="YouTube or Vimeo URL"
                    />
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={addVideo}
                  className="w-full"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Video
                </Button>
              </div>

              <div className="space-y-2">
                <Label>Documentation Files (PDFs)</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#3b82f6] transition-colors cursor-pointer">
                  <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Upload PDF documentation</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label>External Links</Label>
                {formData.links.map((link, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={link.text}
                      onChange={(e) => {
                        const newLinks = [...formData.links];
                        newLinks[index].text = e.target.value;
                        setFormData((prev) => ({ ...prev, links: newLinks }));
                      }}
                      placeholder="Link text"
                      className="flex-1"
                    />
                    <Input
                      value={link.url}
                      onChange={(e) => {
                        const newLinks = [...formData.links];
                        newLinks[index].url = e.target.value;
                        setFormData((prev) => ({ ...prev, links: newLinks }));
                      }}
                      placeholder="URL"
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeLink(index)}
                      className="text-[#ef4444]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={addLink}
                  className="w-full"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Link
                </Button>
              </div>
            </TabsContent>

            {/* TAB 5: License Settings */}
            <TabsContent value="license" className="space-y-6 py-6">
              <div className="space-y-2">
                <Label htmlFor="maxAccounts">Max MT5 Accounts per License</Label>
                <Input
                  id="maxAccounts"
                  type="number"
                  value={formData.maxAccounts}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, maxAccounts: e.target.value }))
                  }
                  placeholder="2"
                />
              </div>

              <div className="space-y-2">
                <Label>License Duration</Label>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    value={formData.licenseDuration}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, licenseDuration: e.target.value }))
                    }
                    placeholder="1"
                    className="flex-1"
                  />
                  <Select
                    value={formData.licenseDurationUnit}
                    onValueChange={(value) =>
                      setFormData((prev) => ({ ...prev, licenseDurationUnit: value }))
                    }
                  >
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="days">Days</SelectItem>
                      <SelectItem value="months">Months</SelectItem>
                      <SelectItem value="years">Years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-[#EDF4F3] rounded-lg">
                <div>
                  <Label htmlFor="autoRenewal">Auto-Renewal Option</Label>
                  <p className="text-sm text-gray-500">Feature coming soon</p>
                </div>
                <Switch
                  id="autoRenewal"
                  checked={formData.autoRenewal}
                  onCheckedChange={(checked) =>
                    setFormData((prev) => ({ ...prev, autoRenewal: checked }))
                  }
                  disabled
                />
              </div>
            </TabsContent>

            {/* TAB 6: SEO & Meta */}
            <TabsContent value="seo" className="space-y-6 py-6">
              <div className="space-y-2">
                <Label htmlFor="metaTitle">Meta Title</Label>
                <Input
                  id="metaTitle"
                  value={formData.metaTitle}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, metaTitle: e.target.value }))
                  }
                  placeholder="Page title for search engines"
                  maxLength={60}
                />
                <p className="text-xs text-gray-500 text-right">
                  {formData.metaTitle.length}/60
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="metaDescription">Meta Description</Label>
                <Textarea
                  id="metaDescription"
                  value={formData.metaDescription}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, metaDescription: e.target.value }))
                  }
                  placeholder="Brief description for search results"
                  maxLength={160}
                  className="min-h-[100px]"
                />
                <p className="text-xs text-gray-500 text-right">
                  {formData.metaDescription.length}/160
                </p>
              </div>

              <div className="space-y-2">
                <Label>OG Image (Social Share)</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#3b82f6] transition-colors cursor-pointer">
                  <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Upload social share image</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Recommended: 1200x630px
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Keywords/Tags</Label>
                <div className="flex gap-2">
                  <Input
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                    placeholder="Type and press Enter"
                  />
                  <Button type="button" onClick={addTag}>
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.tags.map((tag) => (
                    <Badge
                      key={tag}
                      className="bg-[#3b82f6]/10 text-[#3b82f6] hover:bg-[#3b82f6]/20"
                    >
                      {tag}
                      <button
                        onClick={() => removeTag(tag)}
                        className="ml-2 hover:text-[#ef4444]"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            </TabsContent>
          </ScrollArea>
        </Tabs>

        <DialogFooter className="p-6 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between w-full">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handleSaveAsDraft}
                disabled={isSaving}
              >
                Save as Draft
              </Button>
              <Button
                onClick={handlePublish}
                disabled={isSaving}
                className="bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white"
              >
                {isSaving ? "Saving..." : product ? "Update Product" : "Publish Product"}
              </Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
