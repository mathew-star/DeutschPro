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
import { GripVertical, MoreHorizontal, Pencil, Plus, Search, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import {
  createVocab,
  deleteVocab,
  importVocabCsv,
  listProfessions,
  listVocab,
  reorderVocab,
  updateVocab,
} from "@/lib/admin/services";
import type { VocabularyItem } from "@/lib/admin/types";
import { GENERAL_PROFESSION_FILTER } from "@/lib/admin/types";
import {
  vocabSchema,
  type VocabFormValues,
} from "@/lib/admin/validation/schemas";
import { VOCAB_CATEGORY_TAGS } from "@/lib/admin/constants";
import { CsvImportDialog } from "@/components/admin/csv-import-dialog";
import { EmptyState } from "@/components/admin/empty-state";
import { VOCAB_CSV_TEMPLATE } from "@/lib/admin/import/vocab-csv";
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
  canReorder,
  onEdit,
  onDelete,
}: {
  item: VocabularyItem;
  canReorder: boolean;
  onEdit: (item: VocabularyItem) => void;
  onDelete: (item: VocabularyItem) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: item.id, disabled: !canReorder });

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
        className="cursor-grab text-muted-foreground hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
        disabled={!canReorder}
        title={canReorder ? undefined : "Clear search and category filters to reorder"}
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
  const [selectedScope, setSelectedScope] = useState<string>(GENERAL_PROFESSION_FILTER);
  const [search, setSearch] = useState("");
  const [categoryTag, setCategoryTag] = useState("all");
  const [items, setItems] = useState<VocabularyItem[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<VocabularyItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<VocabularyItem | null>(null);
  const [importOpen, setImportOpen] = useState(false);

  const professionsQuery = useQuery({
    queryKey: ["admin", "professions"],
    queryFn: listProfessions,
  });

  const vocabQuery = useQuery({
    queryKey: ["admin", "vocab", selectedScope, search, categoryTag],
    queryFn: () => listVocab(selectedScope, { search, categoryTag }),
  });

  useEffect(() => {
    if (vocabQuery.data) setItems(vocabQuery.data);
  }, [vocabQuery.data]);

  // Reordering a filtered subset would renumber it 1..n and collide with the
  // hidden items' positions, so only allow it on the full list.
  const canReorder = search.trim() === "" && categoryTag === "all";

  const form = useForm<VocabFormValues>({
    resolver: zodResolver(vocabSchema),
    defaultValues: {
      professionId: null,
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
    onError: (error) => toast.error(error.message || "Failed to save vocabulary"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteVocab(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "vocab"] });
      toast.success("Vocabulary deleted");
      setDeleteTarget(null);
    },
    onError: (error) => toast.error(error.message || "Failed to delete vocabulary"),
  });

  const reorderMutation = useMutation({
    mutationFn: (orderedIds: string[]) =>
      reorderVocab(selectedScope, orderedIds),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "vocab"] });
      toast.success("Order updated");
    },
    onError: (error) => {
      // Roll the optimistic order back to what the server has.
      if (vocabQuery.data) setItems(vocabQuery.data);
      toast.error(error.message || "Failed to update order");
    },
  });

  function scopeProfessionId(): string | null {
    return selectedScope === GENERAL_PROFESSION_FILTER ? null : selectedScope;
  }

  function openCreate() {
    setEditing(null);
    form.reset({
      professionId: scopeProfessionId(),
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
    if (!canReorder || !over || active.id === over.id) return;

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
            Manage general and profession-specific vocabulary. Drag to reorder.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setImportOpen(true)}>
            <Upload className="size-4" />
            Import CSV
          </Button>
          <Button onClick={openCreate}>
            <Plus className="size-4" />
            Add Term
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Select value={selectedScope} onValueChange={setSelectedScope}>
          <SelectTrigger className="w-full sm:w-56">
            <SelectValue placeholder="Select scope" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={GENERAL_PROFESSION_FILTER}>
              General (no profession)
            </SelectItem>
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

      {vocabQuery.isLoading || professionsQuery.isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          title="No vocabulary items"
          description={
            selectedScope === GENERAL_PROFESSION_FILTER
              ? "Add general German terms used across everyday work and life in Germany."
              : "Add terms for this profession to build the vocabulary library."
          }
          actionLabel="Add Term"
          onAction={openCreate}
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
                  canReorder={canReorder}
                  onEdit={openEdit}
                  onDelete={setDeleteTarget}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}

      <CsvImportDialog
        open={importOpen}
        onOpenChange={setImportOpen}
        title="Import vocabulary from CSV"
        noun="term"
        templateCsv={VOCAB_CSV_TEMPLATE}
        templateFileName="deutschpro-vocabulary-template.csv"
        runImport={importVocabCsv}
        onImported={(result) => {
          queryClient.invalidateQueries({ queryKey: ["admin", "vocab"] });
          toast.success(
            `Imported ${result.inserted} term${result.inserted === 1 ? "" : "s"}` +
              (result.duplicateRows ? ` · ${result.duplicateRows} duplicates skipped` : "")
          );
        }}
        columnsHelp={
          <>
            <p>
              Required: <code>word_de</code>, <code>word_en</code>.
            </p>
            <p>
              Optional: <code>profession</code> (profession slug, blank = general),{" "}
              <code>sentence_de</code>, <code>sentence_en</code>, <code>pronunciation_ipa</code>,{" "}
              <code>category_tag</code> (tool, action, safety, communication, other),{" "}
              <code>image_url</code>, <code>is_active</code> (default true). Terms whose German
              word already exists in the same scope are skipped; new terms are added at the end of
              each list.
            </p>
          </>
        }
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit Vocabulary" : "Add Vocabulary"}
            </DialogTitle>
            <DialogDescription>
              Terms appear on vocabulary pages and flashcard quizzes — general or
              profession-specific.
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={form.handleSubmit((values) => saveMutation.mutate(values))}
            className="grid gap-4"
          >
            <div className="grid gap-2">
              <Label>Scope</Label>
              <Select
                value={form.watch("professionId") ?? "none"}
                onValueChange={(v) =>
                  form.setValue("professionId", v === "none" ? null : v)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="General vocabulary" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">General (no profession)</SelectItem>
                  {professionsQuery.data?.map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      {p.nameEn}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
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
