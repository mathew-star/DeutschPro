"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { format } from "date-fns";
import {
  Check,
  MoreHorizontal,
  Pencil,
  Search,
  Star,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  approveBlogPost,
  featureBlogPost,
  listBlogPosts,
  rejectBlogPost,
  updateBlogPost,
} from "@/lib/admin/services";
import type { BlogPost, BlogStatus } from "@/lib/admin/types";
import {
  blogRejectSchema,
  type BlogRejectFormValues,
} from "@/lib/admin/validation/schemas";
import { BLOG_STATUSES, DEFAULT_PAGE_SIZE } from "@/lib/admin/constants";
import { EmptyState } from "@/components/admin/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";

const statusVariant: Record<
  BlogStatus,
  "default" | "secondary" | "destructive" | "outline"
> = {
  pending: "secondary",
  approved: "default",
  rejected: "destructive",
  featured: "outline",
};

export function BlogModerationManager() {
  const queryClient = useQueryClient();
  const [status, setStatus] = useState<BlogStatus | "all">("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [editPost, setEditPost] = useState<BlogPost | null>(null);
  const [rejectPost, setRejectPost] = useState<BlogPost | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editBody, setEditBody] = useState("");

  const postsQuery = useQuery({
    queryKey: ["admin", "blog", { status, search, page }],
    queryFn: () =>
      listBlogPosts({ status, search, page, pageSize: DEFAULT_PAGE_SIZE }),
  });

  const rejectForm = useForm<BlogRejectFormValues>({
    resolver: zodResolver(blogRejectSchema),
    defaultValues: { rejectionReason: "" },
  });

  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: ["admin", "blog"] });

  const approveMutation = useMutation({
    mutationFn: approveBlogPost,
    onSuccess: () => {
      invalidate();
      toast.success("Post approved");
    },
    onError: (error) => {
      // A refused stale action means the post changed: show the new version.
      invalidate();
      toast.error(error.message || "Failed to approve post");
    },
  });

  const rejectMutation = useMutation({
    mutationFn: ({ post, reason }: { post: BlogPost; reason: string }) =>
      rejectBlogPost(post, reason),
    onSuccess: () => {
      invalidate();
      toast.success("Post rejected");
      setRejectPost(null);
      rejectForm.reset();
    },
    onError: (error) => {
      // A refused stale action means the post changed: show the new version.
      invalidate();
      toast.error(error.message || "Failed to reject post");
    },
  });

  const featureMutation = useMutation({
    mutationFn: featureBlogPost,
    onSuccess: () => {
      invalidate();
      toast.success("Post featured on homepage");
    },
    onError: (error) => {
      // A refused stale action means the post changed: show the new version.
      invalidate();
      toast.error(error.message || "Failed to feature post");
    },
  });

  const editMutation = useMutation({
    mutationFn: () =>
      updateBlogPost(editPost!.id, {
        title: editTitle,
        bodyMarkdown: editBody,
      }),
    onSuccess: () => {
      invalidate();
      toast.success("Post updated");
      setEditPost(null);
    },
    onError: (error) => toast.error(error.message || "Failed to update post"),
  });

  function openEdit(post: BlogPost) {
    setEditPost(post);
    setEditTitle(post.title);
    setEditBody(post.bodyMarkdown);
  }

  const totalPages = Math.ceil((postsQuery.data?.total ?? 0) / DEFAULT_PAGE_SIZE);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Blog Moderation</h1>
        <p className="text-sm text-muted-foreground">
          Review community submissions before they go live.
        </p>
      </div>

      <Tabs
        value={status}
        onValueChange={(v) => {
          setStatus(v as BlogStatus | "all");
          setPage(1);
        }}
      >
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          {BLOG_STATUSES.map((s) => (
            <TabsTrigger key={s.value} value={s.value}>
              {s.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="relative max-w-md">
        <Search className="absolute top-2.5 left-2.5 size-4 text-muted-foreground" />
        <Input
          className="pl-8"
          placeholder="Search by title or author..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </div>

      {postsQuery.isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      ) : postsQuery.data?.data.length === 0 ? (
        <EmptyState
          title="No posts found"
          description="Community blog posts will appear here for moderation."
        />
      ) : (
        <>
          <div className="rounded-lg border">
              <Table className="mobile-card-table">
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Author</TableHead>
                  <TableHead>Profession</TableHead>
                  <TableHead>Words</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-12" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {postsQuery.data?.data.map((post) => (
                  <TableRow key={post.id}>
                    <TableCell data-label="Title" className="max-w-xs truncate font-medium">
                      {post.title}
                    </TableCell>
                    <TableCell data-label="Author">{post.authorName}</TableCell>
                    <TableCell data-label="Profession">{post.professionTag}</TableCell>
                    <TableCell data-label="Words">{post.wordCount}</TableCell>
                    <TableCell data-label="Date" className="text-sm text-muted-foreground">
                      {format(new Date(post.createdAt), "MMM d, yyyy")}
                    </TableCell>
                    <TableCell data-label="Status">
                      <Badge variant={statusVariant[post.status]} className="capitalize">
                        {post.status}
                      </Badge>
                    </TableCell>
                    <TableCell data-label="Actions">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon-sm">
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => openEdit(post)}>
                            <Pencil className="size-4" /> Edit
                          </DropdownMenuItem>
                          {post.status === "pending" ? (
                            <>
                              <DropdownMenuItem
                                onClick={() => approveMutation.mutate(post)}
                              >
                                <Check className="size-4" /> Approve
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => setRejectPost(post)}
                              >
                                <X className="size-4" /> Reject
                              </DropdownMenuItem>
                            </>
                          ) : null}
                          {post.status === "approved" ? (
                            <DropdownMenuItem
                              onClick={() => featureMutation.mutate(post)}
                            >
                              <Star className="size-4" /> Feature
                            </DropdownMenuItem>
                          ) : null}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {totalPages > 1 ? (
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Page {page} of {totalPages}
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          ) : null}
        </>
      )}

      <Dialog open={!!editPost} onOpenChange={() => setEditPost(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Post</DialogTitle>
            <DialogDescription>
              Make minor fixes before approving. Major rewrites should be
              requested from the author.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="editTitle">Title</Label>
              <Input
                id="editTitle"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="editBody">Body (Markdown)</Label>
              <Textarea
                id="editBody"
                rows={12}
                value={editBody}
                onChange={(e) => setEditBody(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditPost(null)}>
              Cancel
            </Button>
            <Button
              onClick={() => editMutation.mutate()}
              disabled={editMutation.isPending}
            >
              {editMutation.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!rejectPost} onOpenChange={() => setRejectPost(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Post</DialogTitle>
            <DialogDescription>
              Provide a reason. This will be shared with the author.
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={rejectForm.handleSubmit((values) =>
              rejectPost &&
              rejectMutation.mutate({
                post: rejectPost,
                reason: values.rejectionReason,
              })
            )}
            className="grid gap-4"
          >
            <div className="grid gap-2">
              <Label htmlFor="rejectionReason">Rejection Reason</Label>
              <Textarea
                id="rejectionReason"
                rows={4}
                {...rejectForm.register("rejectionReason")}
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setRejectPost(null)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="destructive"
                disabled={rejectMutation.isPending}
              >
                Reject Post
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
