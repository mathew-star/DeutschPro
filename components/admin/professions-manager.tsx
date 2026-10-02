"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { MoreHorizontal, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  createProfession,
  deleteProfession,
  listProfessions,
  updateProfession,
} from "@/lib/admin/services";
import type { Profession } from "@/lib/admin/types";
import { slugify } from "@/lib/slug";
import {
  professionSchema,
  type ProfessionFormValues,
} from "@/lib/admin/validation/schemas";
import { PROFESSION_CATEGORIES } from "@/lib/admin/constants";
import { EmptyState } from "@/components/admin/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

const defaultValues: ProfessionFormValues = {
  nameEn: "",
  nameDe: "",
  slug: "",
  category: "healthcare",
  description: "",
  iconUrl: null,
  isActive: true,
  sortOrder: 0,
};

export function ProfessionsManager() {
  const queryClient = useQueryClient();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Profession | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Profession | null>(null);
  const [slugEdited, setSlugEdited] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["admin", "professions"],
    queryFn: listProfessions,
  });

  const form = useForm<ProfessionFormValues>({
    resolver: zodResolver(professionSchema),
    defaultValues,
  });

  const saveMutation = useMutation({
    mutationFn: async (values: ProfessionFormValues) => {
      if (editing) return updateProfession(editing.id, values);
      return createProfession(values);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "professions"] });
      toast.success(editing ? "Profession updated" : "Profession created");
      setDialogOpen(false);
      setEditing(null);
      form.reset(defaultValues);
    },
    onError: (error) => toast.error(error.message || "Failed to save profession"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteProfession(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "professions"] });
      toast.success("Profession deleted");
      setDeleteTarget(null);
    },
    onError: (error) => toast.error(error.message || "Failed to delete profession"),
  });

  function openCreate() {
    setEditing(null);
    setSlugEdited(false);
    form.reset(defaultValues);
    setDialogOpen(true);
  }

  function openEdit(profession: Profession) {
    setEditing(profession);
    setSlugEdited(true);
    form.reset({
      nameEn: profession.nameEn,
      nameDe: profession.nameDe,
      slug: profession.slug,
      category: profession.category,
      description: profession.description,
      iconUrl: profession.iconUrl,
      isActive: profession.isActive,
      sortOrder: profession.sortOrder,
    });
    setDialogOpen(true);
  }

  const categoryLabel = (value: string) =>
    PROFESSION_CATEGORIES.find((c) => c.value === value)?.label ?? value;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Professions</h1>
          <p className="text-sm text-muted-foreground">
            Manage trade categories and profession metadata.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="size-4" />
          Add Profession
        </Button>
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-40 w-full" />
          ))}
        </div>
      ) : data?.length === 0 ? (
        <EmptyState
          title="No professions yet"
          description="Add professions to enable trade-specific tests and vocabulary."
          actionLabel="Add Profession"
          onAction={openCreate}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data?.map((profession) => (
            <Card key={profession.id}>
              <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                <div>
                  <CardTitle className="text-base">{profession.nameEn}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {profession.nameDe}
                  </p>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                      <MoreHorizontal className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => openEdit(profession)}>
                      <Pencil className="size-4" /> Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-destructive"
                      onClick={() => setDeleteTarget(profession)}
                    >
                      <Trash2 className="size-4" /> Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">
                    {categoryLabel(profession.category)}
                  </Badge>
                  <Badge variant={profession.isActive ? "default" : "secondary"}>
                    {profession.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>
                <p className="line-clamp-2 text-sm text-muted-foreground">
                  {profession.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit Profession" : "Create Profession"}
            </DialogTitle>
            <DialogDescription>
              Professions appear in test selection and vocabulary pages.
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={form.handleSubmit((values) => saveMutation.mutate(values))}
            className="grid gap-4"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="nameEn">English Name</Label>
                <Input
                  id="nameEn"
                  {...form.register("nameEn", {
                    onChange: (e) => {
                      if (!editing && !slugEdited) {
                        form.setValue("slug", slugify(e.target.value), {
                          shouldValidate: true,
                        });
                      }
                    },
                  })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="nameDe">German Name</Label>
                <Input id="nameDe" {...form.register("nameDe")} />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="slug">URL Slug</Label>
              <Input
                id="slug"
                {...form.register("slug", {
                  onChange: () => setSlugEdited(true),
                })}
                placeholder="nurse"
              />
              <p className="text-xs text-muted-foreground">
                Public URL: <span className="font-mono">/vocabulary/{form.watch("slug") || "slug"}</span>
              </p>
              {form.formState.errors.slug ? (
                <p className="text-xs text-destructive">
                  {form.formState.errors.slug.message}
                </p>
              ) : null}
            </div>
            <div className="grid gap-2">
              <Label>Category</Label>
              <Select
                value={form.watch("category")}
                onValueChange={(v) =>
                  form.setValue(
                    "category",
                    v as ProfessionFormValues["category"]
                  )
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PROFESSION_CATEGORIES.map((c) => (
                    <SelectItem key={c.value} value={c.value}>
                      {c.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" rows={3} {...form.register("description")} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="iconUrl">Icon URL (optional)</Label>
              <Input id="iconUrl" {...form.register("iconUrl")} placeholder="https://..." />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="sortOrder">Sort Order</Label>
              <Input
                id="sortOrder"
                type="number"
                min={0}
                {...form.register("sortOrder", { valueAsNumber: true })}
              />
            </div>
            <div className="flex items-center gap-2">
              <Switch
                id="isActive"
                checked={form.watch("isActive")}
                onCheckedChange={(checked) => form.setValue("isActive", checked)}
              />
              <Label htmlFor="isActive">Active</Label>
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
            <AlertDialogTitle>Delete profession?</AlertDialogTitle>
            <AlertDialogDescription>
              This will also unlink associated questions. Vocabulary items for
              this profession will be removed.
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
