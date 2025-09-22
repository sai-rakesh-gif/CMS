
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Plus, 
  Grid3X3, 
  List, 
  Filter, 
  Image, 
  File, 
  Film, 
  MoreVertical,
  FileEdit,
  Trash2, 
  Download,
  Link2
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";

// Get media items from localStorage or use default if empty
const getStoredMedia = () => {
  const stored = localStorage.getItem('mediaItems');
  return stored ? JSON.parse(stored) : [
    { id: 1, type: "image", name: "hero-image.jpg", size: "1.2 MB", date: "2023-05-15", src: "https://via.placeholder.com/300x200" },
    { id: 2, type: "image", name: "team-photo.jpg", size: "2.4 MB", date: "2023-05-10", src: "https://via.placeholder.com/300x200" },
    { id: 3, type: "document", name: "annual-report.pdf", size: "4.5 MB", date: "2023-05-08", src: "" },
    { id: 4, type: "video", name: "product-demo.mp4", size: "18 MB", date: "2023-05-05", src: "" },
    { id: 5, type: "image", name: "office-location.jpg", size: "1.8 MB", date: "2023-05-01", src: "https://via.placeholder.com/300x200" },
    { id: 6, type: "document", name: "user-guide.pdf", size: "3.2 MB", date: "2023-04-28", src: "" },
    { id: 7, type: "image", name: "product-banner.jpg", size: "2.1 MB", date: "2023-04-25", src: "https://via.placeholder.com/300x200" },
    { id: 8, type: "video", name: "tutorial.mp4", size: "25 MB", date: "2023-04-20", src: "" },
  ];
};

const Media = () => {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMedia, setSelectedMedia] = useState<any>(null);
  const [mediaItems, setMediaItems] = useState(getStoredMedia());

  useEffect(() => {
    // Update media items when localStorage changes
    const handleStorageChange = () => {
      setMediaItems(getStoredMedia());
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Initial load
    setMediaItems(getStoredMedia());
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const filteredMedia = mediaItems.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (id: number) => {
    const updatedItems = mediaItems.filter(item => item.id !== id);
    localStorage.setItem('mediaItems', JSON.stringify(updatedItems));
    setMediaItems(updatedItems);
    
    if (selectedMedia && selectedMedia.id === id) {
      setSelectedMedia(null);
    }
    
    toast.success("Media deleted successfully");
  };

  const handleCopyLink = (item: any) => {
    if (item.src) {
      navigator.clipboard.writeText(item.src)
        .then(() => {
          toast.success("Link copied to clipboard");
        })
        .catch(() => {
          toast.error("Failed to copy link");
        });
    } else {
      toast.error("No link available for this media");
    }
  };

  return (
    <DashboardLayout title="Media Library">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <Input
              placeholder="Search media..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon">
              <Filter size={18} />
            </Button>
            <Button variant="outline" size="icon" onClick={() => setView("grid")} className={view === "grid" ? "bg-accent" : ""}>
              <Grid3X3 size={18} />
            </Button>
            <Button variant="outline" size="icon" onClick={() => setView("list")} className={view === "list" ? "bg-accent" : ""}>
              <List size={18} />
            </Button>
            <Button asChild>
              <Link to="/dashboard/create-new?tab=media">
                <Plus size={18} className="mr-2" />
                Add Media
              </Link>
            </Button>
          </div>
        </div>

        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All Media</TabsTrigger>
            <TabsTrigger value="images">Images</TabsTrigger>
            <TabsTrigger value="videos">Videos</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6">
            {view === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredMedia.map((item) => (
                  <MediaGridItem 
                    key={item.id} 
                    item={item} 
                    onSelect={() => setSelectedMedia(item)}
                    onDelete={() => handleDelete(item.id)}
                    onCopyLink={() => handleCopyLink(item)}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                {filteredMedia.map((item) => (
                  <MediaListItem 
                    key={item.id} 
                    item={item} 
                    onSelect={() => setSelectedMedia(item)}
                    onDelete={() => handleDelete(item.id)}
                    onCopyLink={() => handleCopyLink(item)}
                  />
                ))}
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="images" className="mt-6">
            {view === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredMedia.filter(i => i.type === "image").map((item) => (
                  <MediaGridItem 
                    key={item.id} 
                    item={item} 
                    onSelect={() => setSelectedMedia(item)}
                    onDelete={() => handleDelete(item.id)}
                    onCopyLink={() => handleCopyLink(item)}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                {filteredMedia.filter(i => i.type === "image").map((item) => (
                  <MediaListItem 
                    key={item.id} 
                    item={item} 
                    onSelect={() => setSelectedMedia(item)}
                    onDelete={() => handleDelete(item.id)}
                    onCopyLink={() => handleCopyLink(item)}
                  />
                ))}
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="videos" className="mt-6">
            {view === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredMedia.filter(i => i.type === "video").map((item) => (
                  <MediaGridItem 
                    key={item.id} 
                    item={item} 
                    onSelect={() => setSelectedMedia(item)}
                    onDelete={() => handleDelete(item.id)}
                    onCopyLink={() => handleCopyLink(item)}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                {filteredMedia.filter(i => i.type === "video").map((item) => (
                  <MediaListItem 
                    key={item.id} 
                    item={item} 
                    onSelect={() => setSelectedMedia(item)}
                    onDelete={() => handleDelete(item.id)}
                    onCopyLink={() => handleCopyLink(item)}
                  />
                ))}
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="documents" className="mt-6">
            {view === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredMedia.filter(i => i.type === "document").map((item) => (
                  <MediaGridItem 
                    key={item.id} 
                    item={item} 
                    onSelect={() => setSelectedMedia(item)}
                    onDelete={() => handleDelete(item.id)}
                    onCopyLink={() => handleCopyLink(item)}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                {filteredMedia.filter(i => i.type === "document").map((item) => (
                  <MediaListItem 
                    key={item.id} 
                    item={item} 
                    onSelect={() => setSelectedMedia(item)}
                    onDelete={() => handleDelete(item.id)}
                    onCopyLink={() => handleCopyLink(item)}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {selectedMedia && (
          <Dialog open={!!selectedMedia} onOpenChange={() => setSelectedMedia(null)}>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle>{selectedMedia.title || selectedMedia.name}</DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-100 rounded-md aspect-video flex items-center justify-center">
                  {selectedMedia.type === "image" ? (
                    <img src={selectedMedia.src} alt={selectedMedia.name} className="max-h-full max-w-full object-contain" />
                  ) : selectedMedia.type === "video" && selectedMedia.src ? (
                    <video 
                      src={selectedMedia.src} 
                      controls 
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : selectedMedia.type === "video" ? (
                    <Film size={48} className="text-gray-400" />
                  ) : (
                    <File size={48} className="text-gray-400" />
                  )}
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-500">File Details</h4>
                    <div className="mt-2 space-y-2">
                      <p><span className="font-medium">Name:</span> {selectedMedia.name}</p>
                      <p><span className="font-medium">Type:</span> {selectedMedia.type}</p>
                      <p><span className="font-medium">Size:</span> {selectedMedia.size}</p>
                      <p><span className="font-medium">Uploaded:</span> {selectedMedia.date}</p>
                      {selectedMedia.description && (
                        <p><span className="font-medium">Description:</span> {selectedMedia.description}</p>
                      )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    {selectedMedia.src && (
                      <Button variant="outline" className="w-full justify-start" size="sm"
                        onClick={() => {
                          const link = document.createElement('a');
                          link.href = selectedMedia.src;
                          link.download = selectedMedia.name;
                          link.click();
                        }}
                      >
                        <Download size={16} className="mr-2" />
                        Download
                      </Button>
                    )}
                    <Button 
                      variant="outline" 
                      className="w-full justify-start" 
                      size="sm"
                      onClick={() => handleCopyLink(selectedMedia)}
                    >
                      <Link2 size={16} className="mr-2" />
                      Copy Link
                    </Button>
                    <Button variant="outline" className="w-full justify-start" size="sm">
                      <FileEdit size={16} className="mr-2" />
                      Edit Details
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start text-destructive hover:text-destructive" 
                      size="sm"
                      onClick={() => {
                        handleDelete(selectedMedia.id);
                        setSelectedMedia(null);
                      }}
                    >
                      <Trash2 size={16} className="mr-2" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </DashboardLayout>
  );
};

const MediaGridItem = ({ item, onSelect, onDelete, onCopyLink }: { 
  item: any; 
  onSelect: () => void;
  onDelete: () => void;
  onCopyLink: () => void;
}) => {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div 
          className="aspect-video bg-gray-100 flex items-center justify-center cursor-pointer"
          onClick={onSelect}
        >
          {item.type === "image" ? (
            <img src={item.src} alt={item.name} className="w-full h-full object-cover" />
          ) : item.type === "video" && item.src ? (
            <video 
              src={item.src} 
              className="w-full h-full object-cover"
              onMouseOver={e => {
                const target = e.target as HTMLVideoElement;
                target.play();
              }}
              onMouseOut={e => {
                const target = e.target as HTMLVideoElement;
                target.pause();
                target.currentTime = 0;
              }}
            />
          ) : item.type === "video" ? (
            <Film size={36} className="text-gray-400" />
          ) : (
            <File size={36} className="text-gray-400" />
          )}
        </div>
        <div className="p-3 flex items-center justify-between">
          <div className="truncate">
            <p className="font-medium truncate" title={item.title || item.name}>
              {item.title || item.name}
            </p>
            <p className="text-xs text-gray-500">{item.size}</p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreVertical size={16} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Options</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onSelect}>View Details</DropdownMenuItem>
              {item.src && <DropdownMenuItem onClick={() => {
                const link = document.createElement('a');
                link.href = item.src;
                link.download = item.name;
                link.click();
              }}>Download</DropdownMenuItem>}
              <DropdownMenuItem onClick={onCopyLink}>Copy Link</DropdownMenuItem>
              <DropdownMenuItem>Edit</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive" onClick={onDelete}>Delete</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  );
};

const MediaListItem = ({ item, onSelect, onDelete, onCopyLink }: {
  item: any; 
  onSelect: () => void;
  onDelete: () => void;
  onCopyLink: () => void;
}) => {
  return (
    <div 
      className="flex items-center p-3 bg-card rounded-md hover:bg-accent/20 cursor-pointer"
    >
      <div className="h-10 w-10 rounded bg-gray-100 flex items-center justify-center mr-3"
        onClick={onSelect}
      >
        {item.type === "image" ? (
          <img src={item.src} alt={item.name} className="h-10 w-10 object-cover rounded" />
        ) : item.type === "video" && item.src ? (
          <video 
            src={item.src} 
            className="h-10 w-10 object-cover rounded"
          />
        ) : item.type === "video" ? (
          <Film size={20} className="text-gray-500" />
        ) : (
          <File size={20} className="text-gray-500" />
        )}
      </div>
      <div className="flex-1 min-w-0" onClick={onSelect}>
        <p className="font-medium truncate">{item.title || item.name}</p>
        <p className="text-xs text-gray-500">{item.size} • {item.date}</p>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreVertical size={16} />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Options</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={onSelect}>View Details</DropdownMenuItem>
          {item.src && <DropdownMenuItem onClick={() => {
            const link = document.createElement('a');
            link.href = item.src;
            link.download = item.name;
            link.click();
          }}>Download</DropdownMenuItem>}
          <DropdownMenuItem onClick={onCopyLink}>Copy Link</DropdownMenuItem>
          <DropdownMenuItem>Edit</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-destructive" onClick={onDelete}>Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default Media;
