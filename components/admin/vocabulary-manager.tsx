"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, MoreHorizontal, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  createVocab,
  deleteVocab,
  listProfessions,
  listVocab,
  reorderVocab,
  updateVocab,
} from "@/lib/admin/services";
import type { VocabularyItem } from "@/lib/admin/types";
import {
  vocabSchema,
  type VocabFormValues,
} from "@/lib/admin/validation/schemas";
import { VOCAB_CATEGORY_TAGS } from "@/lib/admin/constants";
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
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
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
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";

function SortableVocabRow({
  item,
  onEdit,
  onDelete,
}: {
  item: VocabularyItem;
  onEdit: (item: VocabularyItem) => void;
  onDelete: (item: VocabularyItem) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-3 rounded-lg border bg-card px-3 py-3"
    >
      <button
        type="button"
        className="cursor-grab text-muted-foreground hover:text-foreground"
        {...attributes}
        {...listeners}
        aria-label="Drag to reorder"
      >
        <GripVertical className="size-4" />
      </button>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="font-medium">{item.wordDe}</span>
          <span className="text-muted-foreground">→</span>
          <span className="text-sm">{item.wordEn}</span>
          <Badge variant="outline" className="ml-auto shrink-0 capitalize">
            {item.categoryTag}
          </Badge>
        </div>
        <p className="mt-1 truncate text-xs text-muted-foreground">
          {item.sentenceDe}
        </p>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon-sm">
            <MoreHorizontal className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => onEdit(item)}>
            <Pencil className="size-4" /> Edit
          </DropdownMenuItem>
          <DropdownMenuItem
            className="text-destructive"
            onClick={() => onDelete(item)}
          >
            <Trash2 className="size-4" /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export function VocabularyManager() {
  const queryClient = useQueryClient();
  const [selectedProfessionId, setSelectedProfessionId] = useState<string>("");
  const [search, setSearch] = useState("");
  const [categoryTag, setCategoryTag] = useState("all");
  const [items, setItems] = useState<VocabularyItem[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<VocabularyItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<VocabularyItem | null>(null);

  const professionsQuery = useQuery({
    queryKey: ["admin", "professions"],
    queryFn: listProfessions,
  });

  useEffect(() => {
    if (!selectedProfessionId && professionsQuery.data?.[0]) {
      setSelectedProfessionId(professionsQuery.data[0].id);
    }
  }, [professionsQuery.data, selectedProfessionId]);

  const vocabQuery = useQuery({
    queryKey: ["admin", "vocab", selectedProfessionId, search, categoryTag],
    queryFn: () =>
      listVocab(selectedProfessionId, { search, categoryTag }),
    enabled: !!selectedProfessionId,
  });

  useEffect(() => {
    if (vocabQuery.data) setItems(vocabQuery.data);
  }, [vocabQuery.data]);

  const form = useForm<VocabFormValues>({
    resolver: zodResolver(vocabSchema),
    defaultValues: {
      professionId: "",
      wordDe: "",
      wordEn: "",
      sentenceDe: "",
      sentenceEn: "",
      pronunciationIpa: "",
      imageUrl: null,
      categoryTag: "tool",
      sortOrder: 0,
      isActive: true,
    },
  });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const saveMutation = useMutation({
    mutationFn: async (values: VocabFormValues) => {
      if (editing) return updateVocab(editing.id, values);
      return createVocab({
        ...values,
        sortOrder: (vocabQuery.data?.length ?? 0) + 1,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "vocab"] });
      toast.success(editing ? "Vocabulary updated" : "Vocabulary added");
      setDialogOpen(false);
      setEditing(null);
    },
    onError: () => toast.error("Failed to save vocabulary"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteVocab(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "vocab"] });
      toast.success("Vocabulary deleted");
      setDeleteTarget(null);
    },
    onError: () => toast.error("Failed to delete vocabulary"),
  });

  const reorderMutation = useMutation({
    mutationFn: (orderedIds: string[]) =>
      reorderVocab(selectedProfessionId, orderedIds),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "vocab"] });
      toast.success("Order updated");
    },
  });

  function openCreate() {
    setEditing(null);
    form.reset({
      professionId: selectedProfessionId,
      wordDe: "",
      wordEn: "",
      sentenceDe: "",
      sentenceEn: "",
      pronunciationIpa: "",
      imageUrl: null,
      categoryTag: "tool",
      sortOrder: (vocabQuery.data?.length ?? 0) + 1,
      isActive: true,
    });
    setDialogOpen(true);
  }

  function openEdit(item: VocabularyItem) {
    setEditing(item);
    form.reset({
      professionId: item.professionId,
      wordDe: item.wordDe,
      wordEn: item.wordEn,
      sentenceDe: item.sentenceDe,
      sentenceEn: item.sentenceEn,
      pronunciationIpa: item.pronunciationIpa,
      imageUrl: item.imageUrl,
      categoryTag: item.categoryTag,
      sortOrder: item.sortOrder,
      isActive: item.isActive,
    });
    setDialogOpen(true);
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = items.findIndex((i) => i.id === active.id);
    const newIndex = items.findIndex((i) => i.id === over.id);
    const reordered = arrayMove(items, oldIndex, newIndex);
    setItems(reordered);
    reorderMutation.mutate(reordered.map((i) => i.id));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Vocabulary</h1>
          <p className="text-sm text-muted-foreground">
            Manage profession-specific vocabulary items. Drag to reorder.
          </p>
        </div>
        <Button onClick={openCreate} disabled={!selectedProfessionId}>
          <Plus className="size-4" />
          Add Term
        </Button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Select
          value={selectedProfessionId}
          onValueChange={setSelectedProfessionId}
        >
          <SelectTrigger className="w-full sm:w-56">
            <SelectValue placeholder="Select profession" />
          </SelectTrigger>
          <SelectContent>
            {professionsQuery.data?.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.nameEn}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="relative flex-1">
          <Search className="absolute top-2.5 left-2.5 size-4 text-muted-foreground" />
          <Input
            className="pl-8"
            placeholder="Search terms..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={categoryTag} onValueChange={setCategoryTag}>
          <SelectTrigger className="w-full sm:w-44">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {VOCAB_CATEGORY_TAGS.map((t) => (
              <SelectItem key={t.value} value={t.value}>
                {t.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {!professionsQuery.isLoading && professionsQuery.data?.length === 0 ? (
        <EmptyState
          title="No professions yet"
          description="Create a profession first — vocabulary is always tied to a profession."
        />
      ) : vocabQuery.isLoading || professionsQuery.isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          title="No vocabulary items"
          description="Add terms for this profession to build the vocabulary library."
          actionLabel={selectedProfessionId ? "Add Term" : undefined}
          onAction={selectedProfessionId ? openCreate : undefined}
        />
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={items.map((i) => i.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-2">
              {items.map((item) => (
                <SortableVocabRow
                  key={item.id}
                  item={item}
                  onEdit={openEdit}
                  onDelete={setDeleteTarget}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit Vocabulary" : "Add Vocabulary"}
            </DialogTitle>
            <DialogDescription>
              Terms appear on profession vocabulary pages and flashcard quizzes.
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={form.handleSubmit((values) => saveMutation.mutate(values))}
            className="grid gap-4"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="wordDe">German Word</Label>
                <Input id="wordDe" {...form.register("wordDe")} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="wordEn">English Word</Label>
                <Input id="wordEn" {...form.register("wordEn")} />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="sentenceDe">German Example</Label>
              <Textarea id="sentenceDe" rows={2} {...form.register("sentenceDe")} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="sentenceEn">English Example</Label>
              <Textarea id="sentenceEn" rows={2} {...form.register("sentenceEn")} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="pronunciationIpa">IPA Pronunciation</Label>
              <Input id="pronunciationIpa" {...form.register("pronunciationIpa")} />
            </div>
            <div className="grid gap-2">
              <Label>Category</Label>
              <Select
                value={form.watch("categoryTag")}
                onValueChange={(v) =>
                  form.setValue("categoryTag", v as VocabFormValues["categoryTag"])
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {VOCAB_CATEGORY_TAGS.map((t) => (
                    <SelectItem key={t.value} value={t.value}>
                      {t.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="imageUrl">Image URL (optional)</Label>
              <Input id="imageUrl" {...form.register("imageUrl")} />
            </div>
            <div className="flex items-center gap-2">
              <Switch
                id="vocabActive"
                checked={form.watch("isActive")}
                onCheckedChange={(checked) => form.setValue("isActive", checked)}
              />
              <Label htmlFor="vocabActive">Active</Label>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={saveMutation.isPending}>
                {saveMutation.isPending ? "Saving..." : "Save"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete vocabulary term?</AlertDialogTitle>
            <AlertDialogDescription>
              &ldquo;{deleteTarget?.wordDe}&rdquo; will be permanently removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteTarget && deleteMutation.mutate(deleteTarget.id)}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
