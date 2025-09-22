
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UploadCloud, Image, FileText, Film, FileCheck, Plus } from "lucide-react";
import { toast } from "sonner";

// Utility function to generate a unique ID
const generateId = () => Math.floor(Math.random() * 10000) + 1;

// Get media items from localStorage or default to empty array
const getStoredMedia = () => {
  const stored = localStorage.getItem('mediaItems');
  return stored ? JSON.parse(stored) : [];
};

const CreateNew = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [mediaTitle, setMediaTitle] = useState("");
  const [mediaDescription, setMediaDescription] = useState("");
  const [altText, setAltText] = useState("");
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [videoTab, setVideoTab] = useState<"upload" | "youtube" | "vimeo">("upload");
  
  const searchParams = new URLSearchParams(window.location.search);
  const defaultTab = searchParams.get('tab') || 'content';

  useEffect(() => {
    // Clear file preview when component unmounts
    return () => {
      if (filePreview && filePreview.startsWith('blob:')) {
        URL.revokeObjectURL(filePreview);
      }
    };
  }, [filePreview]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success("Content created successfully!");
      setIsSubmitting(false);
    }, 1500);
  };

  const handleMediaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      toast.error("Please upload a file");
      return;
    }

    setIsSubmitting(true);
    
    // Create a new media item
    const fileType = file.type.split('/')[0];
    const mediaItem = {
      id: generateId(),
      type: fileType === 'image' ? 'image' : 
            fileType === 'video' ? 'video' : 'document',
      name: file.name,
      title: mediaTitle || file.name,
      description: mediaDescription,
      altText: altText,
      size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      date: new Date().toISOString().split('T')[0],
      src: filePreview,
      file: file
    };

    // Get existing media items and add the new one
    const mediaItems = getStoredMedia();
    const updatedMediaItems = [mediaItem, ...mediaItems];
    
    // Save to localStorage (in a real app, you'd upload to a server)
    localStorage.setItem('mediaItems', JSON.stringify(updatedMediaItems));
    
    // Show success message and reset form
    setTimeout(() => {
      toast.success("Media uploaded successfully!");
      setIsSubmitting(false);
      setFile(null);
      setFilePreview(null);
      setMediaTitle("");
      setMediaDescription("");
      setAltText("");
      navigate('/dashboard/media');
    }, 1000);
  };

  const handleVideoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Implement video upload or embedding
    setTimeout(() => {
      toast.success("Video added successfully!");
      setIsSubmitting(false);
      navigate('/dashboard/media');
    }, 1000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      
      // Create a preview URL for the file
      if (selectedFile.type.startsWith('image/')) {
        const previewUrl = URL.createObjectURL(selectedFile);
        setFilePreview(previewUrl);
      } else if (selectedFile.type.startsWith('video/')) {
        const previewUrl = URL.createObjectURL(selectedFile);
        setFilePreview(previewUrl);
      } else {
        setFilePreview(null);
      }

      // Set default title to filename
      setMediaTitle(selectedFile.name);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      setFile(droppedFile);
      
      // Create a preview URL for the file
      if (droppedFile.type.startsWith('image/')) {
        const previewUrl = URL.createObjectURL(droppedFile);
        setFilePreview(previewUrl);
      } else if (droppedFile.type.startsWith('video/')) {
        const previewUrl = URL.createObjectURL(droppedFile);
        setFilePreview(previewUrl);
      } else {
        setFilePreview(null);
      }

      // Set default title to filename
      setMediaTitle(droppedFile.name);
    }
  };

  return (
    <DashboardLayout title="Create New Content">
      <Tabs defaultValue={defaultTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="content">
            <FileText className="mr-2 h-4 w-4" />
            Content
          </TabsTrigger>
          <TabsTrigger value="media">
            <Image className="mr-2 h-4 w-4" />
            Media
          </TabsTrigger>
          <TabsTrigger value="video">
            <Film className="mr-2 h-4 w-4" />
            Video
          </TabsTrigger>
        </TabsList>

        <TabsContent value="content">
          <Card>
            <CardHeader>
              <CardTitle>Create New Content</CardTitle>
              <CardDescription>
                Create a new page, post, or other content for your website.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="title">
                      Title <span className="text-destructive">*</span>
                    </Label>
                    <Input id="title" placeholder="Enter title" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="slug">Slug</Label>
                    <Input id="slug" placeholder="my-page-url" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="content-type">
                    Content Type <span className="text-destructive">*</span>
                  </Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select content type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="page">Page</SelectItem>
                      <SelectItem value="blog">Blog Post</SelectItem>
                      <SelectItem value="news">News Article</SelectItem>
                      <SelectItem value="product">Product</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">
                    Description <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Enter a brief description"
                    required
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="content">
                    Content <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="content"
                    placeholder="Write your content here..."
                    required
                    rows={10}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tags">Tags</Label>
                  <Input id="tags" placeholder="tag1, tag2, tag3" />
                  <p className="text-sm text-gray-500">Separate tags with commas</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="status">Status</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="draft">Draft</SelectItem>
                        <SelectItem value="published">Published</SelectItem>
                        <SelectItem value="scheduled">Scheduled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="author">Author</Label>
                    <Input id="author" placeholder="Content author" />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Creating..." : "Create Content"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="media">
          <Card>
            <CardHeader>
              <CardTitle>Upload Media</CardTitle>
              <CardDescription>
                Upload images, documents, or other media files to your library.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleMediaSubmit} className="space-y-6">
                <div 
                  className={`border-2 border-dashed rounded-lg p-6 text-center ${
                    dragActive ? "border-primary bg-primary/5" : "border-gray-300"
                  } ${filePreview ? "pb-0" : "pb-6"}`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <div className="flex flex-col items-center">
                    {!filePreview ? (
                      <>
                        <UploadCloud className="h-12 w-12 text-gray-400 mb-4" />
                        <h3 className="text-lg font-medium">Drag and drop your files</h3>
                        <p className="text-sm text-gray-500 mt-2 mb-4">
                          or click to browse from your computer
                        </p>
                      </>
                    ) : (
                      file?.type.startsWith('image/') ? (
                        <div className="w-full mb-4">
                          <img 
                            src={filePreview} 
                            alt="Preview" 
                            className="max-h-48 mx-auto object-contain rounded-md" 
                          />
                        </div>
                      ) : file?.type.startsWith('video/') ? (
                        <div className="w-full mb-4">
                          <video 
                            src={filePreview}
                            controls
                            className="max-h-48 w-full mx-auto object-contain rounded-md"
                          />
                        </div>
                      ) : (
                        <div className="w-full flex items-center justify-center mb-4">
                          <FileCheck className="text-green-500" size={48} />
                        </div>
                      )
                    )}
                    
                    <div className="relative">
                      <input
                        type="file"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        onChange={handleFileChange}
                      />
                      <Button type="button" variant="outline">
                        {filePreview ? "Change file" : "Browse Files"}
                      </Button>
                    </div>
                    
                    {file && (
                      <div className="mt-4 p-3 bg-gray-50 rounded-md flex items-center gap-2 w-full">
                        <FileCheck className="text-green-500" size={18} />
                        <span className="text-sm font-medium truncate">{file.name}</span>
                        <span className="text-xs text-gray-500 ml-auto">
                          {(file.size / (1024 * 1024)).toFixed(2)} MB
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="media-title">
                      Title <span className="text-destructive">*</span>
                    </Label>
                    <Input 
                      id="media-title" 
                      placeholder="Media title" 
                      required 
                      value={mediaTitle}
                      onChange={(e) => setMediaTitle(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="alt-text">Alt Text</Label>
                    <Input 
                      id="alt-text" 
                      placeholder="Alternative text for images" 
                      value={altText}
                      onChange={(e) => setAltText(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="media-description">Description</Label>
                  <Textarea
                    id="media-description"
                    placeholder="Describe this media file"
                    rows={3}
                    value={mediaDescription}
                    onChange={(e) => setMediaDescription(e.target.value)}
                  />
                </div>

                <div className="flex justify-end">
                  <Button type="submit" disabled={isSubmitting || !file}>
                    {isSubmitting ? "Uploading..." : "Upload Media"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="video">
          <Card>
            <CardHeader>
              <CardTitle>Add Video</CardTitle>
              <CardDescription>
                Upload a video or embed from YouTube or Vimeo
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleVideoSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="video-type">
                    Video Type <span className="text-destructive">*</span>
                  </Label>
                  <Select 
                    value={videoTab} 
                    onValueChange={(value: "upload" | "youtube" | "vimeo") => setVideoTab(value)}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select video type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="upload">Upload Video</SelectItem>
                      <SelectItem value="youtube">YouTube Embed</SelectItem>
                      <SelectItem value="vimeo">Vimeo Embed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {videoTab === "upload" && (
                  <div 
                    className="border-2 border-dashed rounded-lg p-12 text-center"
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                  >
                    <div className="flex flex-col items-center">
                      {filePreview && file?.type.startsWith('video/') ? (
                        <div className="w-full mb-4">
                          <video 
                            src={filePreview}
                            controls
                            className="max-h-60 mx-auto rounded-md"
                          />
                        </div>
                      ) : (
                        <>
                          <Film className="h-12 w-12 text-gray-400 mb-4" />
                          <h3 className="text-lg font-medium">Upload your video</h3>
                          <p className="text-sm text-gray-500 mt-2 mb-4">
                            Supports MP4, MOV, WebM (max 500MB)
                          </p>
                        </>
                      )}
                      <div className="relative">
                        <input
                          type="file"
                          accept="video/*"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          onChange={handleFileChange}
                        />
                        <Button type="button" variant="outline">
                          {filePreview ? "Change Video" : "Select Video"}
                        </Button>
                      </div>
                      {file && file.type.startsWith('video/') && (
                        <div className="mt-4 p-3 bg-gray-50 rounded-md flex items-center gap-2 w-full">
                          <FileCheck className="text-green-500" size={18} />
                          <span className="text-sm font-medium truncate">{file.name}</span>
                          <span className="text-xs text-gray-500 ml-auto">
                            {(file.size / (1024 * 1024)).toFixed(2)} MB
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {videoTab !== "upload" && (
                  <div className="space-y-2">
                    <Label htmlFor="video-url">
                      {videoTab === "youtube" ? "YouTube URL" : "Vimeo URL"} <span className="text-destructive">*</span>
                    </Label>
                    <Input 
                      id="video-url" 
                      placeholder={`Enter ${videoTab === "youtube" ? "YouTube" : "Vimeo"} URL`} 
                      required 
                    />
                    <p className="text-sm text-gray-500">
                      {videoTab === "youtube" 
                        ? "Example: https://www.youtube.com/watch?v=dQw4w9WgXcQ" 
                        : "Example: https://vimeo.com/123456789"}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="video-title">
                      Title <span className="text-destructive">*</span>
                    </Label>
                    <Input id="video-title" placeholder="Video title" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="video-duration">Duration</Label>
                    <Input id="video-duration" placeholder="e.g. 2:30" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="video-description">
                    Description <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="video-description"
                    placeholder="Describe this video"
                    required
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="video-tags">Tags</Label>
                  <Input id="video-tags" placeholder="tag1, tag2, tag3" />
                </div>

                <div className="flex justify-end">
                  <Button 
                    type="submit" 
                    disabled={isSubmitting || (videoTab === "upload" && !file)}
                  >
                    {isSubmitting ? "Adding..." : "Add Video"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
};

export default CreateNew;
